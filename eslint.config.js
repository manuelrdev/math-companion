import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['test-results', 'tmp', 'playwright-report', 'dist', 'public', 'src-tauri', '.venv', 'eslint.config.js', 'scripts'] },
  ...tseslint.configs.recommendedTypeChecked,
  { languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } } },
);
