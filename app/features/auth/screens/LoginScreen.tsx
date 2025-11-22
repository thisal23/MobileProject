import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { loginUser } from '../redux/authSlice';
import { useThemeMode } from '../../../theme/ThemeContext';
import { COLORS, SPACING } from '../../../constants/colors';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../navigation/types';

const LoginSchema = Yup.object().shape({
  username: Yup.string().required('Username is required'),
  password: Yup.string().min(6, 'At least 6 characters').required('Password is required'),
});

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen = ({ navigation }: Props) => {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector(state => state.auth);
  const { theme } = useThemeMode();

  const isLoading = status === 'loading';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
      <MaterialCommunityIcons name="play-circle" size={48} color={theme.primary} />
        <Text style={[styles.title, { color: theme.text }]}>Sportify</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>Watch your game</Text>
      </View>

      <Formik
        initialValues={{ username: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={values => {
          dispatch(loginUser(values));
        }}>
        {({ handleChange, handleSubmit, values, errors, touched }) => (
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="account" size={18} color={theme.muted} />
              <TextInput
                placeholder="Username"
                placeholderTextColor={theme.muted}
                style={[styles.input, { color: theme.text }]}
                autoCapitalize="none"
                autoCorrect={false}
                value={values.username}
                onChangeText={handleChange('username')}
              />
            </View>
            {touched.username && errors.username ? (
              <Text style={styles.errorText}>{errors.username}</Text>
            ) : null}

            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="lock" size={18} color={theme.muted} />
              <TextInput
                placeholder="Password"
                placeholderTextColor={theme.muted}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                style={[styles.input, { color: theme.text }]}
                value={values.password}
                onChangeText={handleChange('password')}
              />
            </View>
            {touched.password && errors.password ? (
              <Text style={styles.errorText}>{errors.password}</Text>
            ) : null}

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable
              disabled={isLoading}
              onPress={() => handleSubmit()}
              style={[styles.button, { backgroundColor: theme.primary, opacity: isLoading ? 0.7 : 1 }]}>
              {isLoading ? <ActivityIndicator color={COLORS.cardLight} /> : <Text style={styles.buttonText}>Login</Text>}
            </Pressable>
          </View>
        )}
      </Formik>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.text }]}>New to Sportify?</Text>
        <Pressable onPress={() => navigation.navigate('Register')}>
          <Text style={[styles.footerLink, { color: theme.primary }]}>Create account</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  subtitle: {
    fontSize: 16,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 13,
  },
  button: {
    marginTop: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.md,
    gap: SPACING.xs,
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    fontWeight: '600',
  },
});

export default LoginScreen;


