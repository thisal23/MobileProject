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
import Feather from 'react-native-vector-icons/Feather';
import { registerUser } from '../redux/authSlice';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { useThemeMode } from '../../../theme/ThemeContext';
import { COLORS, SPACING } from '../../../constants/colors';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../navigation/types';

const RegisterSchema = Yup.object().shape({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  username: Yup.string().min(3).required('Username is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'At least 6 characters').required('Password is required'),
});

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen = ({ navigation }: Props) => {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector(state => state.auth);
  const { theme } = useThemeMode();
  const isLoading = status === 'loading';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: theme.background }]}>
      <Formik
        initialValues={{ firstName: '', lastName: '', username: '', email: '', password: '' }}
        validationSchema={RegisterSchema}
        onSubmit={values => dispatch(registerUser(values))}>
        {({ handleChange, handleSubmit, values, errors, touched }) => (
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.title, { color: theme.text }]}>Create account</Text>

            {(['firstName', 'lastName', 'username', 'email', 'password'] as const).map(field => {
              const isPassword = field === 'password';
              const isEmail = field === 'email';
              const isUsername = field === 'username';
              return (
                <View key={field}>
                  <View style={styles.inputWrapper}>
                    <Feather name={isPassword ? 'lock' : 'user'} size={18} color={theme.muted} />
                    <TextInput
                      placeholder={field === 'username' ? 'Username' : field.replace(/([A-Z])/g, ' $1')}
                      placeholderTextColor={theme.muted}
                      secureTextEntry={isPassword}
                      autoCapitalize={isEmail || isUsername || isPassword ? 'none' : 'words'}
                      autoCorrect={!(isEmail || isUsername)}
                      keyboardType={isEmail ? 'email-address' : 'default'}
                      style={[styles.input, { color: theme.text }]}
                      value={values[field]}
                      onChangeText={handleChange(field)}
                    />
                  </View>
                  {touched[field] && errors[field] ? (
                    <Text style={styles.errorText}>{errors[field]}</Text>
                  ) : null}
                </View>
              );
            })}

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable
              disabled={isLoading}
              onPress={() => handleSubmit()}
              style={[styles.button, { backgroundColor: theme.primary, opacity: isLoading ? 0.7 : 1 }]}>
              {isLoading ? (
                <ActivityIndicator color={COLORS.cardLight} />
              ) : (
                <Text style={styles.buttonText}>Sign up</Text>
              )}
            </Pressable>

            <Pressable style={styles.backLink} onPress={() => navigation.goBack()}>
              <Text style={{ color: theme.primary }}>Back to login</Text>
            </Pressable>
          </View>
        )}
      </Formik>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 13,
    marginBottom: SPACING.xs,
  },
  button: {
    marginTop: SPACING.sm,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  backLink: {
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
});

export default RegisterScreen;


