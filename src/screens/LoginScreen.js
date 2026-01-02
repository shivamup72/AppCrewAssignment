import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  Alert,
  StyleSheet,
  View,
  Text,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { supabase } from '../lib/supabase';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../components/Button';
import AppColors from '../utils/AppColors';
import { fonts } from '../utils/style/fonts';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const insets = useSafeAreaInsets();

  const signUpWithEmail = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email and password required');
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      Alert.alert('Signup error', error.message);
      return;
    }

    if (!data.session) {
      Alert.alert(
        'Verify email',
        'Please check your inbox for email verification.',
      );
    }
  };

  return (
    <View style={styles.safeAreaView}>
      <ImageBackground
        source={require('../assets/images/bg.png')}
        style={[
          styles.imageBackground,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Sign up to get started</Text>

          {/* Email Input */}
          <View style={{ marginTop: 16 }}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#ccc"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            {/* Password Input with Eye Icon */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderRadius: 12,
                backgroundColor: AppColors.Enable_Input_Background,
                marginBottom: 16,
                height: 45,
              }}
            >
              <TextInput
                style={{
                  flex: 1,
                  paddingHorizontal: 14,
                  color: AppColors.whiteTextColor,
                  fontSize: 12,
                  fontFamily: fonts.PoppinsRegular,
                }}
                placeholder="Password"
                placeholderTextColor="#ccc"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(v => !v)}
                style={{
                  paddingHorizontal: 12,
                  height: '100%',
                  justifyContent: 'center',
                }}
              >
                <Icon
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={22}
                  color="#ccc"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title={
                loading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={AppColors.whiteTextColor}
                  />
                ) : (
                  'SIGN UP'
                )
              }
              loading={false}
              onPress={signUpWithEmail}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 24,
    padding: 20,
  },
  title: {
    fontSize: 22,
    color: AppColors.whiteTextColor,
    textAlign: 'center',
    fontFamily: fonts.PoppinsSemiBold,
  },
  subtitle: {
    fontSize: 12,
    color: AppColors.whiteTextColor,
    textAlign: 'center',
    fontFamily: fonts.PoppinsRegular,
  },
  input: {
    width: '100%',
    height: 45,
    borderRadius: 12,
    backgroundColor: AppColors.Enable_Input_Background,
    paddingHorizontal: 14,
    color: AppColors.whiteTextColor,
    fontSize: 12,
    marginBottom: 16,
    fontFamily: fonts.PoppinsRegular,
  },
  buttonContainer: {
    marginTop: 30,
  },
});
