import taiga from '@taiga-ui/prettier-config';

const plugins = [...taiga.plugins, 'prettier-plugin-astro'];

export default {
    ...taiga,
    plugins,
    overrides: [
        ...taiga.overrides,
        {
            files: '*.md',
            options: {plugins: [...plugins, './scripts/prettier-embedded.mjs']},
        },
        {
            // Generated Angular and React tsconfigs contain comments (JSONC).
            files: 'tsconfig*.json',
            options: {
                parser: 'json',
                plugins: [],
            },
        },
        {
            files: '*.astro',
            options: {
                parser: 'astro',
            },
        },
    ],
};
