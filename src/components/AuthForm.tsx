import { useCallback, useState } from 'react';
import { Alert, StyleSheet, Text, View, ViewStyle } from 'react-native';

import {
  Input,
  PrimaryButton,
  SecondaryButton,
  SocialAuthButton,
} from '@/components';
import { copy } from '@/constants/copy';
import { colors, spacing, textStyles } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useAuthIntentStore } from '@/store/authIntentStore';
import type { AuthIntentAction } from '@/types/authIntent';

type AuthFormLayout = 'full' | 'gate';
type AuthFormMode = 'login' | 'signup';

type AuthFormProps = {
  layout?: AuthFormLayout;
  mode?: AuthFormMode;
  intentAction?: AuthIntentAction;
  onSuccess?: () => void | Promise<void>;
  showLegal?: boolean;
  style?: ViewStyle;
};

export function AuthForm({
  layout = 'full',
  mode = 'login',
  intentAction,
  onSuccess,
  showLegal = true,
  style,
}: AuthFormProps) {
  const { signIn, signUp, signInWithGoogle, signInWithApple, isSubmitting } = useAuth();
  const setPendingAction = useAuthIntentStore((state) => state.setPendingAction);
  const [showEmailForm, setShowEmailForm] = useState(layout === 'full');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const rememberIntent = useCallback(() => {
    if (intentAction) {
      setPendingAction(intentAction);
    }
  }, [intentAction, setPendingAction]);

  const completeAuth = useCallback(async () => {
    await onSuccess?.();
  }, [onSuccess]);

  const handleGoogle = async () => {
    rememberIntent();
    const result = await signInWithGoogle();
    if (result.success) {
      await completeAuth();
      return;
    }
    Alert.alert(copy.brand.name, result.error);
  };

  const handleApple = async () => {
    rememberIntent();
    const result = await signInWithApple();
    if (result.success) {
      await completeAuth();
      return;
    }
    Alert.alert(copy.brand.name, result.error);
  };

  const handleLogin = async () => {
    rememberIntent();
    const result = await signIn(email, password);

    if (result.success) {
      await completeAuth();
      return;
    }

    Alert.alert(copy.brand.name, result.error);
  };

  const handleSignUp = async () => {
    rememberIntent();
    const result = await signUp(email, password, name);

    if (result.success) {
      await completeAuth();
      return;
    }

    Alert.alert(copy.brand.name, result.error);
  };

  const emailFields = (
    <View style={styles.form}>
      {mode === 'signup' ? (
        <Input
          label={copy.auth.nameLabel}
          placeholder={copy.auth.namePlaceholder}
          value={name}
          onChangeText={setName}
        />
      ) : null}
      <Input
        autoCapitalize="none"
        keyboardType="email-address"
        label={copy.auth.emailLabel}
        placeholder={copy.auth.emailPlaceholder}
        value={email}
        onChangeText={setEmail}
      />
      <Input
        label={copy.auth.passwordLabel}
        placeholder={copy.auth.passwordPlaceholder}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <PrimaryButton
        disabled={isSubmitting}
        label={mode === 'signup' ? copy.common.signUp : copy.common.logIn}
        loading={isSubmitting}
        onPress={() => void (mode === 'signup' ? handleSignUp() : handleLogin())}
      />
    </View>
  );

  return (
    <View style={[styles.container, style]}>
      <SocialAuthButton
        disabled={isSubmitting}
        loading={isSubmitting}
        provider="google"
        onPress={() => void handleGoogle()}
      />
      <SocialAuthButton
        disabled={isSubmitting}
        loading={isSubmitting}
        provider="apple"
        onPress={() => void handleApple()}
      />

      {layout === 'gate' && !showEmailForm ? (
        <SecondaryButton
          disabled={isSubmitting}
          label={copy.auth.emailLogin}
          onPress={() => setShowEmailForm(true)}
        />
      ) : (
        <>
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>{copy.common.or}</Text>
            <View style={styles.divider} />
          </View>
          {emailFields}
        </>
      )}

      {showLegal ? (
        <Text style={styles.legal}>{copy.auth.mockAuthHint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginVertical: spacing.sm,
  },
  divider: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  dividerText: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  form: {
    gap: spacing.md,
  },
  legal: {
    ...textStyles.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
