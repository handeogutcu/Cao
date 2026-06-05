import { useAuthStore } from '@/store/authStore';
import { ProfileLoginScreen } from '@/screens/ProfileLoginScreen/ProfileLoginScreen';
import { ProfileScreen } from '@/screens/ProfileScreen/ProfileScreen';
import type { ProfileScreenProps } from '@/types/navigation';

export function ProfileGate(props: ProfileScreenProps) {
  const isAuthenticated = useAuthStore((state) => state.user != null);

  if (!isAuthenticated) {
    return <ProfileLoginScreen {...props} />;
  }

  return <ProfileScreen {...props} />;
}
