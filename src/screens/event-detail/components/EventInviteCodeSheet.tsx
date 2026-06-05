import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Input, PrimaryButton } from '@/components';
import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

type EventInviteCodeSheetProps = {
  visible: boolean;
  isSubmitting: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (code: string) => Promise<{ success: boolean; error?: string }>;
};

export function EventInviteCodeSheet({
  visible,
  isSubmitting,
  error,
  onClose,
  onSubmit,
}: EventInviteCodeSheetProps) {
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
    if (result.success) {
      setCode('');
      onClose();
      return;
    }

    setLocalError(result.error ?? copy.eventDetail.inviteCode.invalid);
  };

  const handleClose = () => {
    setCode('');
    setLocalError(null);
    onClose();
  };

  const displayError = localError ?? error;

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={handleClose}>
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <Text style={styles.title}>{copy.eventDetail.inviteCode.enter}</Text>
          <Text style={styles.description}>{copy.eventDetail.inviteCode.lockedDescription}</Text>
          <Input
            autoCapitalize="characters"
            autoCorrect={false}
            error={displayError ?? undefined}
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
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    paddingHorizontal: theme.layout.screenPaddingHorizontal,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing['2xl'],
    gap: theme.spacing.md,
  },
  title: {
    ...theme.textStyles.titleL,
    color: theme.colors.textPrimary,
  },
  description: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
  },
});
