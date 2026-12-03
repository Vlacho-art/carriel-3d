const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

const baseConfig = createJestConfig({
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^three$': '<rootDir>/node_modules/three/build/three.module.js',
  },
});

// Three.js se publica como módulo ES: Jest debe transformarlo.
module.exports = async () => ({
  ...(await baseConfig()),
  transformIgnorePatterns: ['/node_modules/(?!three/)'],
});
