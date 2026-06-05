import { useAuthStore } from '@/store/authStore';
import { ProfileAuthScreen } from '@/screens/ProfileAuthScreen/ProfileAuthScreen';
import { ProfileScreen } from '@/screens/ProfileScreen/ProfileScreen';
import type { ProfileScreenProps } from '@/types/navigation';

export function ProfileGate(props: ProfileScreenProps) {
  const isAuthenticated = useAuthStore((state) => state.user != null);

  if (!isAuthenticated) {
    return <ProfileAuthScreen {...props} />;
  }

  return <ProfileScreen {...props} />;
}
