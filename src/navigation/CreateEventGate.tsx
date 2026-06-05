import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { AuthRequiredScreen } from '@/screens/AuthRequiredScreen/AuthRequiredScreen';
import { CreateEventScreen } from '@/screens/CreateEventScreen/CreateEventScreen';
import { useAuthStore } from '@/store/authStore';
import type { CreateEventScreenProps } from '@/types/navigation';

export function CreateEventGate({ navigation, ...props }: CreateEventScreenProps) {
  const isAuthenticated = useAuthStore((state) => state.user != null);

  if (!isAuthenticated) {
    return (
      <AuthRequiredScreen
        headline={copy.create.gate.headline}
        description={copy.create.gate.description}
        intentAction={{ type: 'navigate_create' }}
        onContinueBrowsing={() => {
          navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
        }}
      />
    );
  }

  return <CreateEventScreen {...props} navigation={navigation} />;
}
