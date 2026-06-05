import type { GoogleWalletPassPayload } from '@/types/walletPass';

/**
 * @production Google Wallet Objects REST API integration.
 */
export async function generateGooglePass(
  _payload: GoogleWalletPassPayload,
): Promise<{ passUrl: string | null; message: string }> {
  return {
    passUrl: null,
    message: 'Google Wallet pass generation is not implemented in this build.',
  };
}
