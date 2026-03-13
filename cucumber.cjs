module.exports = {
  default: {
    formatOptions: {
      snippetInterface: 'async-await'
    },
    require: ['ts-node/register'],
    paths: [
      'specs/features/**/*.feature'
    ],
    import: [
      'tests/step_definitions/**/*.ts',
      'tests/hooks/**/*.ts',
      'tests/support/**/*.ts'
    ],
    format: [
      ['html', 'reports/report.html'],
      ['progress-bar']
    ],
    publishQuiet: true
  }
};
