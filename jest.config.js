module.exports = {
  testEnvironment: 'node',
  verbose: true,
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/tests/fixtures/',
    '/config/'
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/config/'
  ],
  testMatch: [
    '**/tests/**/*.test.js',
    '**/src/**/*.test.js'
  ],
  setupFilesAfterEnv: ['./tests/setup.js'],
  clearMocks: true,
  restoreMocks: true,
  moduleFileExtensions: ['js', 'json'],
  testTimeout: 10000
};
