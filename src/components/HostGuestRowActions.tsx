import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { copy } from '@/constants/copy';
import { theme } from '@/constants/theme';

import { GuestActionMenuSheet, type GuestActionMenuOption } from './GuestActionMenuSheet';
import { CompactActionPill } from './ModerationActions';
import { ModerationActions } from './ModerationActions';

export type HostGuestRowActionsStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'checkedIn'
  | 'menuOnly';

type HostGuestRowActionsProps = {
  status: HostGuestRowActionsStatus;
  guestName: string;
  loading?: boolean;
  onApprove?: () => void;
  onReject?: () => void;
  onCheckIn?: () => void;
  onRestore?: () => void;
  onRemove?: () => void;
  onBlacklist?: () => void;
  onViewTicket?: () => void;
  style?: ViewStyle;
};

const COMPACT_PILL_HEIGHT = 36;

export function HostGuestRowActions({
  status,
  guestName,
  loading = false,
  onApprove,
  onReject,
  onCheckIn,
  onRestore,
  onRemove,
  onBlacklist,
  onViewTicket,
  style,
}: HostGuestRowActionsProps) {
  const [menuVisible, setMenuVisible] = useState(false);

  const menuOptions = useMemo((): GuestActionMenuOption[] => {
    switch (status) {
      case 'approved':
        return [
          ...(onRemove
            ? [
                {
                  label: copy.profile.guestList.actions.removeGuest,
                  onPress: onRemove,
                },
              ]
            : []),
          ...(onBlacklist
            ? [
                {
                  label: copy.profile.guestList.actions.blacklist,
                  onPress: onBlacklist,
                  destructive: true,
                },
              ]
            : []),
        ];
      case 'rejected':
      case 'checkedIn':
      case 'menuOnly':
        return onBlacklist
          ? [
              {
                label: copy.profile.guestList.actions.blacklist,
                onPress: onBlacklist,
                destructive: true,
              },
            ]
          : [];
      default:
        return [];
    }
  }, [onBlacklist, onRemove, status]);

  const showOverflow = menuOptions.length > 0;

  if (status === 'pending') {
    return (
      <ModerationActions
        approveLoading={loading}
        rejectLoading={loading}
        style={style}
        variant="compact"
        onApprove={onApprove}
        onReject={onReject}
      />
    );
  }

  return (
    <>
      <View style={[styles.container, style]}>
        {status === 'approved' ? (
          <CompactActionPill
            label={copy.profile.guestList.actions.markCheckedIn}
            loading={loading}
            tone="brand"
            onPress={onCheckIn}
          />
        ) : null}
        {status === 'rejected' ? (
          <CompactActionPill
            label={copy.profile.guestList.actions.restore}
            loading={loading}
            tone="brand"
            onPress={onRestore}
          />
        ) : null}
        {status === 'checkedIn' ? (
          <CompactActionPill
            label={copy.profile.guestList.actions.viewTicket}
            onPress={onViewTicket}
          />
        ) : null}
        {showOverflow ? (
          <Pressable
            accessibilityLabel={copy.profile.following.moreActions}
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => setMenuVisible(true)}
            style={({ pressed }) => [styles.moreButton, pressed && styles.pressed]}
          >
            <Ionicons color={theme.colors.textMuted} name="ellipsis-horizontal" size={20} />
          </Pressable>
        ) : null}
      </View>

      <GuestActionMenuSheet
        guestName={guestName}
        options={menuOptions}
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flexShrink: 0,
  },
  moreButton: {
    width: COMPACT_PILL_HEIGHT,
    height: COMPACT_PILL_HEIGHT,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderGlass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
});
