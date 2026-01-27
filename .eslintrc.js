module.exports = {
    root: true,
    env: {
        browser: true,
        node: true,
        es2020: true,
    },
    ignorePatterns: ['build/', 'dist/', 'FVTT-module/', 'images/', 'libs/'],
    plugins: ['@typescript-eslint', 'prettier', 'import'],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:import/recommended',
        'plugin:prettier/recommended',
    ],
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        project: './tsconfig.json',
    },
    rules: {
        'prettier/prettier': ['error', { endOfLine: 'auto' }],
        'no-console': 'off',
    },
    overrides: [
        {
            files: ['src/**/*.{ts,tsx,js,jsx}'],
            rules: {},
        },
        {
            // Gulpfile and build scripts: node + CommonJS style
            files: [
                'gulpfile.js',
                'build/**/*.js',
                'src/extension/background.js',
            ],
            env: { node: true, browser: false },
            parserOptions: { sourceType: 'script', ecmaVersion: 2019 },
            rules: {},
        },
        {
            // If you have test files in future
            files: ['**/*.test.{js,ts}'],
            env: { mocha: true, jest: true },
        },
    ],
};
