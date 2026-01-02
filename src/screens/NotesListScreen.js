import React, { useState, useCallback, useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ImageBackground,
  TextInput,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import AppColors from '../utils/AppColors';
import { fonts } from '../utils/style/fonts';
import NoteItem from '../components/NoteItem';

/* ================= FAB ================= */
const Fab = ({ onPress }) => (
  <TouchableOpacity style={styles.fab} onPress={onPress} activeOpacity={0.9}>
    <View style={styles.fabShadow}>
      <Text style={{ fontSize: 28, color: '#fff', fontWeight: 'bold' }}>+</Text>
    </View>
  </TouchableOpacity>
);

/* ================= MAIN SCREEN ================= */
export default function NotesListScreen({ navigation }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const insets = useSafeAreaInsets();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOffline(!state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    setErrorMsg('');

    if (isOffline) {
      setErrorMsg('You are offline. Please check your internet connection.');
      setLoading(false);
      setRefreshing(false);
      return;
    }

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setNotes([]);
        return;
      }

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) {
        setErrorMsg('Failed to fetch notes. Please try again.');
        setNotes([]);
      } else {
        setNotes(data || []);
      }
    } catch {
      setErrorMsg('Unable to load notes. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(fetchNotes, []));

  const handleDelete = id => {
    Alert.alert('Delete Note', 'This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await supabase.from('notes').delete().eq('id', id);
            setNotes(prev => prev.filter(n => n.id !== id));
          } catch {
            Alert.alert('Error', 'Failed to delete note.');
          }
        },
      },
    ]);
  };

  const filteredNotes = notes.filter(n =>
    n.title?.toLowerCase().includes(search.toLowerCase()),
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <View style={styles.root}>
      <ImageBackground
        source={require('../assets/images/bg.png')}
        style={[
          styles.imageBackground,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        {/* HEADER */}
        <View style={styles.headerBar}>
          <View style={styles.headerInner}>
            <Text style={styles.headerTitle}>My Notes</Text>
            <TouchableOpacity
              style={styles.logoutIconBtn}
              onPress={handleLogout}
            >
              <Text style={{ color: '#fff' }}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEARCH */}
        <View style={{ paddingHorizontal: 16, flex: 1 }}>
          <View style={styles.searchBoxWrapper}>
            <View style={styles.searchBoxShadow} />
            <View style={styles.searchBox}>
              <TextInput
                placeholder="Search your notes"
                placeholderTextColor="#94A3B8"
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
              />
            </View>
          </View>

          {/* CONTENT */}
          {errorMsg ? (
            <View style={styles.errorState}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorTitle}>Error</Text>
              <Text style={styles.errorDesc}>{errorMsg}</Text>
              {!isOffline && (
                <TouchableOpacity
                  onPress={fetchNotes}
                  style={styles.emptyButton}
                >
                  <Text style={styles.emptyButtonText}>Retry</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : loading && !notes.length ? (
            <ActivityIndicator size="large" style={{ marginTop: 40 }} />
          ) : filteredNotes.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📝</Text>
              <Text style={styles.emptyTitle}>No Notes Yet</Text>
              <Text style={styles.emptyDesc}>
                You haven't created any notes yet.
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('NoteEdit')}
                style={styles.emptyButton}
              >
                <Text style={styles.emptyButtonText}>
                  Create Your First Note
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <FlatList
                data={filteredNotes}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                  <NoteItem
                    note={{
                      ...item,
                      timestamp: new Date(item.updated_at).toLocaleString(),
                    }}
                    onPress={() =>
                      navigation.navigate('NoteEdit', { note: item })
                    }
                    onPressDelete={() => handleDelete(item.id)}
                  />
                )}
                refreshing={refreshing}
                onRefresh={fetchNotes}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
              />
              <Fab onPress={() => navigation.navigate('NoteEdit')} />
            </>
          )}
        </View>
      </ImageBackground>
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  root: { flex: 1 },
  imageBackground: { flex: 1 },

  headerBar: {
    marginTop: 8,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerInner: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 20,
    color: '#fff',
    fontFamily: fonts.PoppinsMedium,
  },

  logoutIconBtn: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },

  errorState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIcon: { fontSize: 64 },
  errorTitle: {
    fontSize: 24,
    color: '#fff',
    fontFamily: fonts.PoppinsMedium,
  },
  errorDesc: {
    color: '#E2E8F0',
    textAlign: 'center',
    marginVertical: 10,
    fontFamily: fonts.PoppinsMedium,
  },
  emptyButton: {
    backgroundColor: AppColors.Reskinning_Green,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 12,
  },
  emptyButtonText: {
    color: AppColors.Enable_Text_Color,
    fontFamily: fonts.PoppinsMedium,
  },
  emptyDesc: {
    fontFamily: fonts.PoppinsRegular,
    color: AppColors.whiteTextColor,
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 32,
  },
  emptyTitle: {
    fontSize: 14,
    fontFamily: fonts.PoppinsMedium,
    color: AppColors.whiteTextColor,
  },
  searchBoxWrapper: { marginBottom: 14 },
  searchBoxShadow: {
    position: 'absolute',
    top: 8,
    height: 46,
    width: '100%',
    backgroundColor: '#000',
    opacity: 0.08,
    borderRadius: 14,
  },
  searchBox: {
    backgroundColor: '#fff',
    height: 40,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  searchInput: {
    fontSize: 14,
    color: '#222',
    fontFamily: fonts.PoppinsRegular,
  },

  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
  },
  fabShadow: {
    backgroundColor: AppColors.Reskinning_Green,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
});
