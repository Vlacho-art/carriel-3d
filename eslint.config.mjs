import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';

const features = ['home', 'map3d', 'search', 'places', 'culture', 'reviews', 'budget'];

// CONSTITUTION §4: una feature solo importa de shared, nunca de otra feature.
const featureBoundaries = features.map((name) => ({
  files: [`src/features/${name}/**/*.{js,jsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: features
          .filter((other) => other !== name)
          .map((other) => ({ group: [`**/features/${other}/**`, `**/../${other}/**`] })),
      },
    ],
  },
}));

const config = [
  ...nextVitals,
  prettier,
  ...featureBoundaries,
  { rules: { 'max-lines': ['error', 300], 'react/no-danger': 'error' } },
  { ignores: ['.next/**', 'coverage/**'] },
];

export default config;
