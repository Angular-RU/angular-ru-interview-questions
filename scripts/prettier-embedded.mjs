import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {format, getSupportInfo, resolveConfig} from 'prettier';
import {builders} from 'prettier/doc';
import {parsers as markdownParsers, printers as markdownPrinters} from 'prettier/plugins/markdown';

const markdown = markdownPrinters.mdast;
const languages = getSupportInfo().then(({languages}) => languages);
const aliases = new Map([
    ['angular-ts', '.ts'],
    ['angular-html', '.component.html'],
    ['astro', '.astro'],
]);

async function extensionFor(lang) {
    const name = lang.toLowerCase();
    const language = (await languages).find(
        ({name: label, aliases = [], extensions = []}) =>
            label.toLowerCase() === name || aliases.includes(name) || extensions.includes('.' + name),
    );

    return aliases.get(name) ?? language?.extensions?.[0];
}

// Use the original Markdown AST, but select our printer instead of Prettier's built-in one.
export const parsers = {
    markdown: {...markdownParsers.markdown, astFormat: 'taiga-mdast'},
};

export const printers = {
    'taiga-mdast': {
        ...markdown,
        embed(path, options) {
            const embed = markdown.embed(path, options);
            const {lang, type, isIndented} = path.node;

            if (
                options.parser !== 'markdown' ||
                type !== 'code' ||
                isIndented ||
                !lang ||
                typeof embed !== 'function'
            ) {
                return embed;
            }

            return async (textToDoc, print, embeddedPath, embeddedOptions) => {
                const extension = await extensionFor(lang);

                if (!extension || extension === '.md' || extension === '.mdx') {
                    return embed(textToDoc, print, embeddedPath, embeddedOptions);
                }

                const directory = dirname(options.filepath || fileURLToPath(import.meta.url));
                const filepath = resolve(directory, 'snippet' + extension);
                const config = await resolveConfig(filepath, {editorconfig: true});

                return embed(
                    async (source, embedded) => {
                        const formatted = await format(source, {
                            ...config,
                            filepath,
                            parser: config?.parser ?? embedded.parser,
                        });

                        // Keep significant trailing spaces (for example inside a template string)
                        // without adding indentation to otherwise empty lines in nested Markdown.
                        const lines = formatted.replace(/\r?\n$/, '').split(/\r?\n/);

                        return builders.markAsRoot(
                            lines.flatMap((line, index) =>
                                index === lines.length - 1
                                    ? [line]
                                    : [line, /[ \t]$/.test(line) ? builders.literalline : builders.hardline],
                            ),
                        );
                    },
                    print,
                    embeddedPath,
                    embeddedOptions,
                );
            };
        },
    },
};
