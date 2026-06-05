import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Input, PrimaryButton, SecondaryButton } from '@/components';
import { copy } from '@/constants/copy';
import { borderRadius, colors, spacing, textStyles } from '@/constants/theme';

type GuestNameSheetProps = {
  visible: boolean;
  isSubmitting: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (displayName: string) => Promise<{ success: boolean; error?: string }>;
};

export function GuestNameSheet({
  visible,
  isSubmitting,
  error,
  onClose,
  onSubmit,
}: GuestNameSheetProps) {
  const [displayName, setDisplayName] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const trimmed = displayName.trim();
    if (!trimmed) {
      setLocalError(copy.eventDetail.inviteGuest.nameRequired);
      return;
    }

    setLocalError(null);
    const result = await onSubmit(trimmed);
    if (!result.success) {
      setLocalError(result.error ?? copy.errors.validationFailed);
      return;
    }

    setDisplayName('');
    onClose();
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <Text style={styles.title}>{copy.eventDetail.inviteGuest.nameSheetTitle}</Text>
          <Text style={styles.description}>{copy.eventDetail.inviteGuest.nameSheetDescription}</Text>
          <Input
            autoFocus
            error={localError ?? error ?? undefined}
            label={copy.eventDetail.inviteGuest.nameLabel}
            placeholder={copy.eventDetail.inviteGuest.namePlaceholder}
            value={displayName}
            onChangeText={(value) => {
              setDisplayName(value);
              if (localError) {
                setLocalError(null);
              }
            }}
            onSubmitEditing={() => {
              void handleSubmit();
            }}
          />
          <PrimaryButton
            label={copy.common.continue}
            loading={isSubmitting}
            onPress={() => {
              void handleSubmit();
            }}
          />
          <SecondaryButton label={copy.common.cancel} onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surfaceElevated,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    padding: spacing.xl,
    gap: spacing.md,
  },
  title: {
    ...textStyles.titleL,
  },
  description: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
});
