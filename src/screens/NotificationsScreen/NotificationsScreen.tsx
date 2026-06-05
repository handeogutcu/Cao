import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDistanceToNow, parseISO } from 'date-fns';

import {
  ContentColumn,
  EmptyState,
  LoadingState,
  ScreenContainer,
  ScreenHeader,
} from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { theme } from '@/constants/theme';
import { useWalletNotifications } from '@/hooks/useWalletNotifications';
import type { NotificationsScreenProps } from '@/types/navigation';

export function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  const { notifications, isLoading, error, markRead } = useWalletNotifications();

  const openNotification = (ticketId: string, notificationId: string) => {
    markRead(notificationId);
    navigation.getParent()?.navigate(ROUTES.ProfileTab, {
      screen: ROUTES.TicketDetail,
      params: { ticketId },
    });
  };

  if (isLoading) {
    return (
      <ScreenContainer padded={false}>
        <ScreenHeader title={copy.notifications.title} onBack={() => navigation.goBack()} />
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <LoadingState message={copy.polish.loadingNotifications} />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer scrollable padded={false}>
        <ScreenHeader title={copy.notifications.title} onBack={() => navigation.goBack()} />
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <EmptyState title={copy.notifications.title} description={error} />
        </ContentColumn>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable padded={false}>
      <ScreenHeader title={copy.notifications.title} onBack={() => navigation.goBack()} />

      {notifications.length === 0 ? (
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <EmptyState
            compact
            title={copy.emptyStates.noNotifications.title}
            description={copy.emptyStates.noNotifications.description}
          />
        </ContentColumn>
      ) : (
        <ContentColumn style={[screenLayoutStyles.contentColumn, styles.listColumn]}>
          {notifications.map((notification) => (
          <Pressable
            key={notification.id}
            accessibilityRole="button"
            onPress={() => openNotification(notification.ticketId, notification.id)}
            style={({ pressed }) => [
              styles.row,
              !notification.read && styles.unread,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.rowBody}>
              <Text style={styles.title}>{notification.title}</Text>
              <Text style={styles.body}>{notification.body}</Text>
              <Text style={styles.time}>
                {formatDistanceToNow(parseISO(notification.createdAt), { addSuffix: true })}
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
          ))}
        </ContentColumn>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  listColumn: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  unread: {
    backgroundColor: theme.colors.surfaceElevated,
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  rowBody: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.textStyles.bodyStrong,
  },
  body: {
    ...theme.textStyles.body,
    color: theme.colors.textSecondary,
  },
  time: {
    ...theme.textStyles.caption,
    color: theme.colors.textMuted,
  },
  chevron: {
    ...theme.textStyles.subheading,
    color: theme.colors.textMuted,
  },
});
