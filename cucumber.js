module.exports = {
  default: {
    format: ['@cucumber/pretty-formatter', 'json:reports/cucumber.json'],
    paths: ['tests/features/**/*.feature'],
    require: ['tests/steps/**/*.ts', 'tests/support/hooks.ts'],
    worldParameters: {
      apiUrl: process.env.API_URL || 'http://localhost:3000'
    }
  }
}
