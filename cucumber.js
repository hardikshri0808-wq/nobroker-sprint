module.exports = {
    default: {
        require: ['tests/hooks/hooks.js', 'tests/steps/*.js'],
        format: ['progress', 'html:test-results/report.html'],
        publishQuiet: true
    }
};
