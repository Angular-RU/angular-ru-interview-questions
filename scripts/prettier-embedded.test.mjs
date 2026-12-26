import assert from 'node:assert/strict';
import {test} from 'node:test';
import {resolve} from 'node:path';
import {format, resolveConfig} from 'prettier';

const filepath = resolve('src/pages/angular/index.md');
const config = await resolveConfig(filepath, {editorconfig: true});
const md = (source, options = {}) => format(source, {...config, filepath, ...options});
const fence = (language, source) => '```' + language + '\n' + source + '\n```\n';

async function standalone(extension, source) {
    const file = resolve('src/pages/angular/snippet.' + extension);
    return format(source, {...(await resolveConfig(file, {editorconfig: true})), filepath: file});
}

const source = 'function f(){if(true){return 1;}}';

for (const [language, extension, input] of [
    ['ts', 'ts', source],
    ['typescript', 'ts', source],
    ['angular-ts', 'ts', source],
    ['js', 'js', source],
    ['tsx', 'tsx', 'function Item(){return <div className="foo" id="item">Hello</div>}'],
    ['html', 'html', '@if(ok){<div class="x" id="a">x</div>}'],
    ['angular-html', 'component.html', '@if(ok){<div class="x" id="a">x</div>}'],
    ['css', 'css', '.x{color:red;--tui-gap: 4px}'],
    ['scss', 'scss', '.x{&:hover{color:red}}'],
    ['json', 'json', '{"a":1,"b":{"c":3}}'],
    ['yaml', 'yml', 'a:\n b: 42'],
]) {
    test(`fenced ${language} uses the corresponding file configuration`, async () => {
        const expected = fence(language, (await standalone(extension, input)).trimEnd());
        const result = await md(fence(language, input));

        assert.equal(result, expected);
        assert.equal(await md(result), result);
    });
}

test('Markdown text and nested code retain their own indentation', async () => {
    const formatted = (await standalone('ts', source)).trimEnd();
    const list = '- Example\n\n' + fence('ts title="demo"', source).replace(/^./gm, '  $&');
    const quote = fence('ts', source).replace(/^./gm, '> $&');
    const expectedList = '- Example\n\n' + fence('ts title="demo"', formatted).replace(/^./gm, '  $&');
    const expectedQuote = fence('ts', formatted).replace(/^./gm, '> $&');

    assert.equal(await md(list), expectedList);
    assert.equal(await md(quote), expectedQuote);
    assert.equal(await md(expectedList), expectedList);
    assert.equal(await md(expectedQuote), expectedQuote);
});

test('blank lines inside nested code do not gain trailing spaces', async () => {
    const input = '- Example\n\n  ```ts\n  function f(){if(true){return 1;}\n\n  return 0;}\n  ```\n';
    const result = await md(input);

    assert.doesNotMatch(result, /^[ \t]+$/m);
    assert.equal(await md(result), result);
});

test('preserves significant trailing whitespace within a template string', async () => {
    const text = 'const value = `first  \n second\n`;';

    assert.equal(await md(fence('ts', text)), fence('ts', (await standalone('ts', text)).trimEnd()));
});

test('preserves delimiter length, code fence metadata and language', async () => {
    const input = '~~~~ts title="demo"\nconst code = "```";\n~~~~\n';
    const result = await md(input);

    assert.equal(result, '````ts title="demo"\nconst code = \'```\';\n````\n');
    assert.equal(await md(result), result);
});

test('ignores unknown languages, invalid samples and formatting opt-out', async () => {
    for (const input of [
        fence('unknown', '  raw  text'),
        fence('ts', 'this is not valid ts'),
        '<!-- prettier-ignore -->\n' + fence('ts', source),
    ]) {
        assert.equal(await md(input), input);
    }

    assert.equal(await md(fence('ts', source), {embeddedLanguageFormatting: 'off'}), fence('ts', source));
    assert.equal(await md(fence('md', '#   heading')), fence('md', '# heading'));
});
