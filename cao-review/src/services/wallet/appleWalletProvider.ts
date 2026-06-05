import type { ApplePkPassPayload } from '@/types/walletPass';

/**
 * @production PassKit + .pkpass signing via server-side bundle generation.
 */
export async function generateApplePass(
  _payload: ApplePkPassPayload,
): Promise<{ passUrl: string | null; message: string }> {
  return {
    passUrl: null,
    message: 'Apple Wallet pass generation is not implemented in this build.',
  };
}
