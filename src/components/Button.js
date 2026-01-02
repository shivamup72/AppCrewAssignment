import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import AppColors from '../utils/AppColors';

const Button = ({ title, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={onPress}
      style={styles.btnWrapper}
    >
      <Text
        style={{
          color: AppColors.Enable_Text_Color,
          fontSize: 16,
          textTransform: 'uppercase',
          fontWeight: '400',
        }}
      >
        {title}
      </Text>
      <View style={styles.topleft} />
      <View style={styles.bottomright} />
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  btnWrapper: {
    backgroundColor: AppColors.Reskinning_Green,
    height: 44,
    width: 140,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    bottom: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  topleft: {
    backgroundColor: AppColors.Disable_Input_Background,
    height: 25,
    width: 35,
    position: 'absolute',
    left: -24,
    top: -10,
    transform: [{ rotate: '-45deg' }],
  },
  bottomright: {
    backgroundColor: AppColors.Disable_Input_Background,
    height: 25,
    width: 35,
    position: 'absolute',
    right: -24,
    bottom: -10,
    transform: [{ rotate: '-45deg' }],
  },
});
