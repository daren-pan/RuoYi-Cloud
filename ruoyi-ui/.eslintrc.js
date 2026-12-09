// ESLint 配置（Vue 2 + @vue/cli-plugin-eslint 4.4.6 + eslint 6.8）
// 规则集：plugin:vue/essential（模板必检）+ eslint:recommended（基础正确性）
// 风格类规则暂不启用，避免存量代码一次性爆出海量报错；后续可按模块逐步收紧。
module.exports = {
  root: true,
  parserOptions: {
    parser: 'babel-eslint',
    ecmaVersion: 2020,
    sourceType: 'module'
  },
  env: {
    browser: true,
    node: true,
    es6: true
  },
  extends: ['plugin:vue/essential', 'eslint:recommended'],
  plugins: ['vue'],
  globals: {
    // 项目自带的全局常量（见 public/index.html 与 webpack DefinePlugin）
    process: true
  },
  rules: {
    // —— 存量代码友好化：先关闭易误报的风格项，保证“正确性”类错误仍被拦截 ——
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none' }]
  }
}
