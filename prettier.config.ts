import taiga from '@taiga-ui/prettier-config';

export default {
    ...taiga,
    plugins: [...taiga.plugins, 'prettier-plugin-astro'],
    overrides: [
        ...taiga.overrides,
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
