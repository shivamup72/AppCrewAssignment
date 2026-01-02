import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AppColors from '../utils/AppColors';
import { fonts } from '../utils/style/fonts';

const NoteItem = ({ note, onPress, onPressDelete }) => {
  console.log(note, 'noteitem');

  const renderTabComponent = () => (
    <View style={styles.tabContainer}>
      <View style={styles.topleft} />
      <View style={styles.bottomright} />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={onPress}
          style={styles.editButton}
          activeOpacity={1}
        >
          <Text style={styles.buttonText}>Edit</Text>
          <View style={styles.topright} />
          <View style={styles.bottomleft} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onPressDelete}
          style={styles.deleteButton}
          activeOpacity={1}
        >
          <Text style={styles.buttonText}>Delete</Text>
          <View style={styles.topright} />
          <View style={styles.bottomleft} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View
      style={{
        backgroundColor: AppColors.Disable_Input_Background,
        padding: 10,
        borderRadius: 12,
        elevation: 6,
        borderWidth: 1,
        borderColor: AppColors.Enable_Border,
        position: 'relative',
      }}
    >
      <View style={styles.bottomrightWrapper} />
      <TouchableOpacity activeOpacity={1} style={styles.noteContainer}>
        <View style={styles.noteContent}>
          <View style={styles.noteHeader}>
            <Text style={styles.noteTitle}>{note.title}</Text>
          </View>
          <Text style={styles.noteText} numberOfLines={4}>
            {note.content}
          </Text>
        </View>
      </TouchableOpacity>
      {renderTabComponent()}
    </View>
  );
};

const styles = StyleSheet.create({
  noteContainer: {
    backgroundColor: 'rgba(224, 238, 242, 1)',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: AppColors.Disable_Border,
  },
  noteContent: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  noteTitle: {
    color: AppColors.Enable_Text_Color,
    fontSize: 18,
    textTransform: 'uppercase',
    fontWeight: '600',
    width: '60%',
  },
  noteTimestamp: {
    color: AppColors.Enable_Text_Color,
  },
  noteText: {
    color: AppColors.Enable_Text_Color,
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
  },
  tabContainer: {
    backgroundColor: 'rgba(224, 238, 242, 1)',
    width: '60%',
    alignSelf: 'flex-end',
    marginVertical: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    overflow: 'hidden',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  editButton: {
    backgroundColor: AppColors.Disable_Input_Background,
    width: 80,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  deleteButton: {
    backgroundColor: AppColors.red,
    width: 80,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  buttonText: {
    color: AppColors.text_color,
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
  topright: {
    backgroundColor: 'rgba(224, 238, 242, 1)',
    height: 20,
    width: 40,
    position: 'absolute',
    right: -24,
    top: -10,
    transform: [{ rotate: '45deg' }],
  },
  bottomleft: {
    backgroundColor: 'rgba(224, 238, 242, 1)',
    height: 20,
    width: 40,
    position: 'absolute',
    left: -24,
    bottom: -10,
    transform: [{ rotate: '45deg' }],
  },
  bottomrightWrapper: {
    backgroundColor: AppColors.Disable_Input_Background,
    height: 33,
    width: 40,
    position: 'absolute',
    right: -24,
    bottom: -15,
    transform: [{ rotate: '-45deg' }],
    zIndex: 999999,
    borderTopWidth: 1,
    borderColor: AppColors.Reskinning_Green,
  },
});

export default NoteItem;
