import { basename } from 'node:path'
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

/** File names are lowercase words joined by hyphens, such as `case-study.ts`. */
const fileNames = {
  create: (context) => ({
    Program(node) {
      const name = basename(context.filename)
      if (!/^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z]+)+$/.test(name)) {
        context.report({ node, message: `Rename "${name}": use lowercase words and hyphens.` })
      }
    },
  }),
}

export default defineConfig(
  js.configs.recommended,
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    plugins: { project: { rules: { 'file-names': fileNames } } },
    rules: { 'project/file-names': 'error' },
  },
)
