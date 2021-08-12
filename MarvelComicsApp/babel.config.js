module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    'module:metro-react-native-babel-preset',
    '@babel/preset-typescript',
  ],
  sourceMaps: true,
  env: {
    production: {
      plugins: ['react-native-paper/babel', 'transform-remove-console'],
    },
  },
};
