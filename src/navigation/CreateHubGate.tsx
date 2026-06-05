import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { AuthRequiredScreen } from '@/screens/AuthRequiredScreen/AuthRequiredScreen';
import { CreateHubScreen } from '@/screens/CreateHubScreen/CreateHubScreen';
import { useAuthStore } from '@/store/authStore';
import type { CreateHubScreenProps } from '@/types/navigation';

export function CreateHubGate({ navigation, ...props }: CreateHubScreenProps) {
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

  return <CreateHubScreen {...props} navigation={navigation} />;
}
