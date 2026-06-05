import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { TextButton } from '@/components/TextButton';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles, borderRadius } from '@/constants/theme';
import { navigationRef } from '@/navigation/navigationRef';
import { useAuthIntentStore } from '@/store/authIntentStore';
import type { AuthScreenMode } from '@/types/authIntent';

type AuthRequiredModalProps = {
  visible: boolean;
  title: string;
  description: string;
  onClose: () => void;
};

export function AuthRequiredModal({
  visible,
  title,
  description,
  onClose,
}: AuthRequiredModalProps) {
  const openAuth = (mode: AuthScreenMode) => {
    onClose();
    if (navigationRef.isReady()) {
      navigationRef.navigate(ROUTES.Auth, { mode });
    }
  };

  const continueBrowsing = () => {
    useAuthIntentStore.getState().clearPendingAction();
    onClose();
  };

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.card} onPress={(event) => event.stopPropagation()}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          <View style={styles.actions}>
            <PrimaryButton label={copy.common.logIn} onPress={() => openAuth('login')} />
            <SecondaryButton label={copy.common.signUp} onPress={() => openAuth('signup')} />
            <TextButton label={copy.common.continueBrowsing} onPress={continueBrowsing} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function GlobalAuthRequiredModal() {
  const visible = useAuthIntentStore((state) => state.modalVisible);
  const title = useAuthIntentStore((state) => state.modalTitle);
  const description = useAuthIntentStore((state) => state.modalDescription);
  const closeAuthModal = useAuthIntentStore((state) => state.closeAuthModal);

  return (
    <AuthRequiredModal
      visible={visible}
      title={title}
      description={description}
      onClose={closeAuthModal}
    />
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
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
  actions: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
});
