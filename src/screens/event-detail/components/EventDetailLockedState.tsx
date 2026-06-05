import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Input, ContentColumn, PrimaryButton, ScreenContainer, ScreenHeader } from '@/components';
import { copy } from '@/constants/copy';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';

type EventDetailLockedStateProps = {
  eventTitle?: string;
  isSubmitting: boolean;
  error?: string | null;
  onBack: () => void;
  onSubmitCode: (code: string) => Promise<{ success: boolean; error?: string }>;
};

export function EventDetailLockedState({
  eventTitle,
  isSubmitting,
  error,
  onBack,
  onSubmitCode,
}: EventDetailLockedStateProps) {
  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader onBack={onBack} />
      <ContentColumn style={[screenLayoutStyles.contentColumn, styles.content]}>
        <Text style={styles.title}>{copy.eventDetail.inviteCode.lockedTitle}</Text>
        {eventTitle ? <Text style={styles.eventTitle}>{eventTitle}</Text> : null}
        <Text style={styles.description}>{copy.eventDetail.inviteCode.lockedDescription}</Text>
        <LockedInviteForm error={error} isSubmitting={isSubmitting} onSubmit={onSubmitCode} />
      </ContentColumn>
    </ScreenContainer>
  );
}

type LockedInviteFormProps = {
  isSubmitting: boolean;
  error?: string | null;
  onSubmit: (code: string) => Promise<{ success: boolean; error?: string }>;
};

function LockedInviteForm({ isSubmitting, error, onSubmit }: LockedInviteFormProps) {
  const [code, setCode] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const trimmed = code.trim();
    if (!trimmed) {
      setLocalError(copy.eventDetail.inviteCode.invalid);
      return;
    }

    setLocalError(null);
    const result = await onSubmit(trimmed);
    if (!result.success) {
      setLocalError(result.error ?? copy.eventDetail.inviteCode.invalid);
    }
  };

  return (
    <View style={styles.form}>
      <Input
        autoCapitalize="characters"
        autoCorrect={false}
        error={localError ?? error ?? undefined}
        placeholder={copy.eventDetail.inviteCode.placeholder}
        value={code}
        onChangeText={(value) => {
          setCode(value);
          if (localError) {
            setLocalError(null);
          }
        }}
        onSubmitEditing={() => {
          void handleSubmit();
        }}
      />
      <PrimaryButton
        label={copy.eventDetail.inviteCode.enter}
        loading={isSubmitting}
        onPress={() => {
          void handleSubmit();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: theme.spacing.md,
    paddingTop: theme.spacing.lg,
  },
  title: {
    ...theme.textStyles.titleL,
    color: theme.colors.textPrimary,
  },
  eventTitle: {
    ...theme.textStyles.bodyStrong,
    color: theme.colors.textSecondary,
  },
  description: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
  },
  form: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
});
