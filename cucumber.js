module.exports = {
  default: {
    format: ['@cucumber/pretty-formatter', 'json:reports/cucumber.json'],
    paths: ['tests/features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['tests/steps/**/*.ts', 'tests/support/hooks.ts', 'tests/support/world.ts'],
    worldParameters: {
      apiUrl: process.env.API_URL || 'http://localhost:3000'
    },
    formatOptions: {
      colorsEnabled: true
    }
  }
}
