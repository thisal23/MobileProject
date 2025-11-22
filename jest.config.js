module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native'
      + '|@react-native'
      + '|react-native-vector-icons'
      + '|@react-navigation'
      + '|@reduxjs/toolkit'
      + '|immer'
      + '|react-redux'
      + '|@react-native-async-storage/async-storage'
      + ')/)',
  ],
};
