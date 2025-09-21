module.exports = {
  presets: ['module:@react-native/babel-preset'],
   plugins: [
    'react-native-worklets/plugin', // <-- add this at the end
  ],
};
