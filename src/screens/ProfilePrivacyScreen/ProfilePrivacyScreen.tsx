import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ContentColumn, ScreenContainer, ScreenHeader, SettingsToggleRow } from '@/components';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { layout } from '@/constants/theme';
import { useProfilePrivacyStore } from '@/store/profilePrivacyStore';
import type { ProfilePrivacyScreenProps } from '@/types/navigation';

export function ProfilePrivacyScreen({ navigation }: ProfilePrivacyScreenProps) {
  const hydrate = useProfilePrivacyStore((state) => state.hydrate);
  const showHostedEvents = useProfilePrivacyStore((state) => state.showHostedEvents);
  const showJoinedEvents = useProfilePrivacyStore((state) => state.showJoinedEvents);
  const showSavedEvents = useProfilePrivacyStore((state) => state.showSavedEvents);
  const showFollowing = useProfilePrivacyStore((state) => state.showFollowing);
  const setSetting = useProfilePrivacyStore((state) => state.setSetting);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <ScreenHeader title={copy.profile.privacy.title} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
          <Text style={styles.description}>{copy.profile.privacy.description}</Text>

          <View style={styles.list}>
            <SettingsToggleRow
              description={copy.profile.privacy.showHostedEventsHint}
              label={copy.profile.privacy.showHostedEvents}
              value={showHostedEvents}
              onValueChange={(value) => void setSetting('showHostedEvents', value)}
            />
            <SettingsToggleRow
              description={copy.profile.privacy.showJoinedEventsHint}
              label={copy.profile.privacy.showJoinedEvents}
              value={showJoinedEvents}
              onValueChange={(value) => void setSetting('showJoinedEvents', value)}
            />
            <SettingsToggleRow
              description={copy.profile.privacy.showSavedEventsHint}
              label={copy.profile.privacy.showSavedEvents}
              value={showSavedEvents}
              onValueChange={(value) => void setSetting('showSavedEvents', value)}
            />
            <SettingsToggleRow
              description={copy.profile.privacy.showFollowingHint}
              label={copy.profile.privacy.showFollowing}
              value={showFollowing}
              onValueChange={(value) => void setSetting('showFollowing', value)}
            />
          </View>
        </ContentColumn>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: premiumColors.background,
  },
  scroll: {
    paddingBottom: layout.screenBottomPaddingWithTab,
  },
  description: {
    ...premiumTypography.body,
    color: premiumColors.textMuted,
  },
  list: {
    gap: premiumLayout.rowGap,
  },
});
