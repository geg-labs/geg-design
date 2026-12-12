module.exports = {
  preset: '@react-native/jest-preset',
  testMatch: ['<rootDir>/test/**/*.test.tsx'],
  transformIgnorePatterns: ['node_modules/(?!((\\.pnpm/[^/]+/node_modules/)?(@react-native|react-native|react-native-svg|@geg-labs)))'],
  moduleNameMapper: { '^@geg-labs/core$': '<rootDir>/../core/src/index.ts' },
};
