module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Make sure NO other plugins are wrapping this
      'react-native-reanimated/plugin', 
    ],
  };
};