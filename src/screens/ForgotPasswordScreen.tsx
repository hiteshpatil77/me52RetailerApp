import React, {useState} from 'react';
import {View, StyleSheet, KeyboardAvoidingView, Platform, TextStyle} from 'react-native';
import {Card} from '../components/Card';
import {Input} from '../components/Input';
import {Button} from '../components/Button';
import {Text} from '../components/Text';
import {useTheme} from '../theme/ThemeProvider';

type Props = {
  onBack: () => void;
};

export const ForgotPasswordScreen = ({onBack}: Props) => {
  const {colors} = useTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (!email) {
        setError('Please enter your email');
      } else {
        setError('');
        setSubmitted(true);
      }
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, {backgroundColor: colors.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Card style={styles.card}>
        <Text variant="heading" style={styles.title}>Reset Password</Text>
        {submitted ? (
          <Text style={[{textAlign: 'center'} as TextStyle]}>If this email exists, a reset link will be sent.</Text>
        ) : (
          <>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              error={error}
              style={styles.input}
            />
            <Button
              title={loading ? 'Submitting...' : 'Submit'}
              onPress={onSubmit}
              fullWidth
              loading={loading}
            />
            <Button
              title="Back to Login"
              onPress={onBack}
              variant="outline"
              fullWidth
              style={{marginTop: 4}}
            />
          </>
        )}
      </Card>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  card: {
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
    marginHorizontal: 8,
  },
  title: {
    textAlign: 'center',
    marginBottom: 18,
  },
  input: {
    marginBottom: 10,
  },
});
