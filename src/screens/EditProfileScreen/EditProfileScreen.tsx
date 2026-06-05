import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  ContentColumn,
  GradientPrimaryButton,
  Input,
  ProfileAvatar,
  ScreenContainer,
  ScreenHeader,
  SecondaryButton,
} from '@/components';
import { copy } from '@/constants/copy';
import { premiumColors, premiumLayout, premiumTypography } from '@/constants/premiumTheme';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { useProfile } from '@/hooks/useProfile';
import { useAuthStore } from '@/store/authStore';
import type { EditProfileScreenProps } from '@/types/navigation';

type EditProfileForm = {
  displayName: string;
  username: string;
  bio: string;
  city: string;
  instagram: string;
  tiktok: string;
};

export function EditProfileScreen({ navigation }: EditProfileScreenProps) {
  const storeUser = useAuthStore((state) => state.user);
  const { profile, updateProfile } = useProfile();
  const displayProfile = profile ?? storeUser;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState<EditProfileForm>({
    displayName: '',
    username: '',
    bio: '',
    city: '',
    instagram: '',
    tiktok: '',
  });

  useEffect(() => {
    if (!displayProfile) {
      return;
    }

    setForm({
      displayName: displayProfile.displayName,
      username: displayProfile.username ?? '',
      bio: displayProfile.bio,
      city: displayProfile.city,
      instagram: displayProfile.instagram ?? '',
      tiktok: displayProfile.tiktok ?? '',
    });
  }, [displayProfile]);

  const updateField = <K extends keyof EditProfileForm>(key: K, value: EditProfileForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    const result = await updateProfile({
      displayName: form.displayName.trim(),
      username: form.username.trim(),
      bio: form.bio.trim(),
      city: form.city.trim(),
      instagram: form.instagram.trim(),
      tiktok: form.tiktok.trim(),
    });
    setIsSaving(false);

    if (!result.success) {
      Alert.alert(copy.brand.name, result.error);
      return;
    }

    navigation.goBack();
  };

  const handleChangePhoto = () => {
    Alert.alert(copy.profile.edit.changePhoto, copy.profile.edit.changePhotoPlaceholder);
  };

  if (!displayProfile) {
    return null;
  }

  return (
    <ScreenContainer padded={false} style={styles.screen}>
      <ScreenHeader title={copy.profile.edit.title} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ContentColumn style={screenLayoutStyles.contentColumn}>
        <View style={styles.photoSection}>
          <ProfileAvatar online size="lg" uri={displayProfile.avatarUrl} />
          <Pressable
            accessibilityRole="button"
            onPress={handleChangePhoto}
            style={({ pressed }) => [styles.changePhoto, pressed && styles.pressed]}
          >
            <Text style={styles.changePhotoLabel}>{copy.profile.edit.changePhoto}</Text>
          </Pressable>
        </View>

        <View style={styles.formCard}>
          <Input
            label={copy.profile.edit.fields.displayName}
            value={form.displayName}
            onChangeText={(value) => updateField('displayName', value)}
          />
          <Input
            autoCapitalize="none"
            label={copy.profile.edit.fields.username}
            value={form.username}
            onChangeText={(value) => updateField('username', value)}
          />
          <Input
            label={copy.profile.edit.fields.bio}
            multiline
            numberOfLines={3}
            value={form.bio}
            onChangeText={(value) => updateField('bio', value)}
          />
          <Input
            label={copy.profile.edit.fields.city}
            value={form.city}
            onChangeText={(value) => updateField('city', value)}
          />
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionLabel}>{copy.profile.edit.socialSection}</Text>
          <Input
            autoCapitalize="none"
            label={copy.profile.edit.fields.instagram}
            value={form.instagram}
            onChangeText={(value) => updateField('instagram', value)}
          />
          <Input
            autoCapitalize="none"
            label={copy.profile.edit.fields.tiktok}
            value={form.tiktok}
            onChangeText={(value) => updateField('tiktok', value)}
          />
        </View>

        <GradientPrimaryButton
          label={copy.profile.edit.saveChanges}
          loading={isSaving}
          onPress={() => void handleSave()}
        />
        <SecondaryButton label={copy.common.cancel} onPress={() => navigation.goBack()} />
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
    paddingBottom: premiumLayout.sectionGap,
    gap: premiumLayout.sectionGap,
  },
  photoSection: {
    alignItems: 'center',
    gap: premiumLayout.rowGap,
    paddingVertical: premiumLayout.rowGap,
  },
  changePhoto: {
    minHeight: premiumLayout.pillHeight,
    justifyContent: 'center',
    paddingHorizontal: premiumLayout.screenPadding,
  },
  changePhotoLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: premiumColors.accentSoft,
  },
  formCard: {
    gap: premiumLayout.rowGap,
    padding: premiumLayout.screenPadding,
    borderRadius: premiumLayout.cardRadius,
    backgroundColor: premiumColors.surfaceGlass,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
  },
  sectionLabel: {
    ...premiumTypography.caption,
    color: premiumColors.textSecondary,
    fontSize: 13,
    textTransform: 'uppercase',
  },
  pressed: {
    opacity: 0.88,
  },
});
