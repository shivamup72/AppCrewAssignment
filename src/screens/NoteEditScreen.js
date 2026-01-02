import React, { useState, useLayoutEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Animated,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Input } from '@rneui/themed';
import { supabase } from '../lib/supabase';
import { fonts } from '../utils/style/fonts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MAX_LENGTH = 500;

export default function NoteEditScreen({ route, navigation }) {
  const note = route?.params?.note;
  const isEdit = !!note;

  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [loading, setLoading] = useState(false);

  const btnScale = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  /* ================= SAVE ================= */
  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Title is required');
      return;
    }

    setLoading(true);

    if (isEdit) {
      const { error } = await supabase
        .from('notes')
        .update({
          title,
          content,
          updated_at: new Date().toISOString(),
        })
        .eq('id', note.id);

      setLoading(false);

      if (error) Alert.alert('Update Error', error.message);
      else navigation.goBack();
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error } = await supabase.from('notes').insert({
        title,
        content,
        user_id: user.id,
      });

      setLoading(false);

      if (error) Alert.alert('Create Error', error.message);
      else navigation.goBack();
    }
  };

  /* ================= BUTTON ANIM ================= */
  const onPressIn = () =>
    Animated.spring(btnScale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();

  const onPressOut = () =>
    Animated.spring(btnScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();

  /* ================= PROGRESS ================= */
  React.useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: content.length / MAX_LENGTH,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [content]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 10 }]}>
      {/* Custom Header Section */}
      <View style={styles.customHeader}>
        <TouchableOpacity
          style={styles.headerBackBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={{ fontSize: 20, color: '#555' }}>⬅️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitleText}>
          {isEdit ? 'Edit Note' : 'New Note'}
        </Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.card}>
        {/* TITLE */}
        <View style={styles.inputRow}>
          <Input
            label="Title"
            value={title}
            onChangeText={setTitle}
            placeholder="Give your note a title"
            inputContainerStyle={styles.inputBox}
            inputStyle={styles.titleInput}
            labelStyle={styles.label}
            containerStyle={{ flex: 1, marginLeft: 0, paddingLeft: 0 }}
          />
        </View>

        {/* CONTENT */}
        <View style={styles.inputRow}>
          <Input
            label="Content"
            value={content}
            onChangeText={setContent}
            placeholder="Start typing your thoughts..."
            multiline
            numberOfLines={6}
            maxLength={MAX_LENGTH}
            inputContainerStyle={[styles.inputBox, styles.contentBox]}
            inputStyle={styles.contentInput}
            labelStyle={styles.label}
            containerStyle={{ flex: 1, marginLeft: 0, paddingLeft: 0 }}
          />
        </View>

        {/* PROGRESS */}
        <View style={styles.progressRow}>
          <Text style={styles.counter}>
            {content.length}/{MAX_LENGTH}
          </Text>
          <View style={styles.progressTrack}>
            <Animated.View
              style={[styles.progressFill, { width: progressWidth }]}
            />
          </View>
        </View>

        {/* SAVE BUTTON */}
        <Animated.View style={{ transform: [{ scale: btnScale }] }}>
          <TouchableOpacity
            style={[styles.saveBtn, loading && styles.saveBtnDisabled]}
            onPress={handleSave}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={styles.saveText}>
              {loading
                ? isEdit
                  ? 'Saving...'
                  : 'Creating...'
                : isEdit
                ? '✨ Update Note'
                : '✨ Create Note'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  card: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#8CFF05',
    shadowOpacity: 0.18,
    shadowRadius: 32,
    elevation: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 2,
  },
  inputIcon: {
    fontSize: 26,
    marginRight: 10,
    marginTop: 18,
    color: '#8CFF05',
    textShadowColor: '#e0eafc',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  label: {
    fontFamily: fonts.PoppinsBold,
    color: '#111827',
    marginBottom: 6,
  },

  inputBox: {
    borderWidth: 1.2,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    marginTop: 6,
  },

  titleInput: {
    fontFamily: fonts.PoppinsMedium,
    fontSize: 18,
    color: '#111',
  },

  contentBox: {
    minHeight: 140,
    alignItems: 'flex-start',
  },

  contentInput: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 16,
    color: '#374151',
  },

  progressRow: {
    marginTop: 0,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  counter: {
    textAlign: 'right',
    fontFamily: fonts.PoppinsRegular,
    color: '#6B7280',
    fontSize: 12,
    marginBottom: 6,
  },

  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e0eafc',
    overflow: 'hidden',
    flex: 1,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#cfdef3',
  },

  progressFill: {
    height: '100%',
    backgroundColor: 'linear-gradient(90deg, #8CFF05 0%, #00e0d3 100%)',
    borderRadius: 5,
    backgroundColor: '#8CFF05',
    shadowColor: '#8CFF05',
    shadowOpacity: 0.18,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  saveBtn: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 32,
    shadowColor: '#8CFF05',
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 56,
  },
  saveBtnDisabled: {
    opacity: 0.6,
  },
  saveText: {
    fontFamily: fonts.PoppinsBold,
    fontSize: 19,
    color: '#111',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 0,
    paddingTop: 8,
    paddingBottom: 8,
    marginBottom: 2,
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerBackBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f4f8',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
    marginLeft: 8,
  },
  headerTitleText: {
    fontSize: 20,
    fontFamily: fonts.PoppinsMedium,
    color: '#222',
    letterSpacing: 0.2,
    textAlign: 'center',
    flex: 1,
    marginHorizontal: 0,
  },
});
