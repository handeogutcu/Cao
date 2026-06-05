import type { WalletNotificationPayload } from '@/types/walletPass';

/**
 * @production APNs / FCM pass update push notifications.
 */
export async function sendPassNotification(
  _payload: WalletNotificationPayload,
): Promise<{ success: boolean; message: string }> {
  return {
    success: false,
    message: 'Wallet push notifications are not implemented in this build.',
  };
}
