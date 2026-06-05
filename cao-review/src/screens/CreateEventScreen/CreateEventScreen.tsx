import { useEffect, useRef } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  FormStepNav,
  Input,
  PrimaryButton,
  ScreenContainer,
  SecondaryButton,
  SelectableOptionCard,
  StepProgressBar,
  TextButton,
  ToggleField,
} from '@/components';
import { copy } from '@/constants/copy';
import { EVENT_CATEGORIES } from '@/constants/eventCategories';
import { ROUTES } from '@/constants/routes';
import { colors, spacing, textStyles, borderRadius } from '@/constants/theme';
import { useCreateEvent } from '@/hooks/useCreateEvent';
import { EventType } from '@/types/enums';
import type { CreateEventScreenProps } from '@/types/navigation';

export function CreateEventScreen({ navigation }: CreateEventScreenProps) {
  const scrollRef = useRef<ScrollView>(null);
  const wizard = useCreateEvent();
  const {
    form,
    tagsInput,
    step,
    stepTitle,
    totalSteps,
    isSubmitting,
    fieldErrors,
    updateField,
    setTagsInput,
    selectEventType,
    nextStep,
    prevStep,
    saveDraft,
    hydrateDraft,
    publish,
  } = wizard;

  useEffect(() => {
    hydrateDraft();
  }, [hydrateDraft]);

  const handleCancel = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.getParent()?.navigate(ROUTES.HomeTab, { screen: ROUTES.HomeFeed });
  };

  const handleSaveDraft = () => {
    saveDraft();
    Alert.alert(copy.create.wizard.draft.title, copy.create.wizard.draft.message, [
      {
        text: copy.common.continue,
        onPress: () => {
          navigation.getParent()?.navigate(ROUTES.ProfileTab, { screen: ROUTES.MyEvents });
        },
      },
    ]);
  };

  const handlePublish = async () => {
    const result = await publish();
    if (!result.success) {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      Alert.alert(copy.errors.validationFailed, result.error);
      return;
    }

    Alert.alert(copy.create.wizard.publish.title, copy.create.wizard.publish.message, [
      {
        text: copy.common.viewEvent,
        onPress: () => {
          if (result.event?.id) {
            navigation.getParent()?.navigate(ROUTES.HomeTab, {
              screen: ROUTES.EventDetail,
              params: { eventId: result.event.id },
            });
          }
        },
      },
      {
        text: copy.profile.shortcuts.myEvents,
        onPress: () => {
          navigation.getParent()?.navigate(ROUTES.ProfileTab, { screen: ROUTES.MyEvents });
        },
      },
    ]);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepSubtitle}>{copy.create.wizard.access.subtitle}</Text>
            <SelectableOptionCard
              description={copy.create.wizard.access.free.description}
              selected={form.eventType === EventType.Free}
              title={copy.create.wizard.access.free.title}
              onPress={() => selectEventType(EventType.Free)}
            />
            <SelectableOptionCard
              description={copy.create.wizard.access.paid.description}
              selected={form.eventType === EventType.Paid}
              title={copy.create.wizard.access.paid.title}
              onPress={() => selectEventType(EventType.Paid)}
            />
            <SelectableOptionCard
              description={copy.create.wizard.access.inviteOnly.description}
              selected={form.eventType === EventType.InviteOnly}
              title={copy.create.wizard.access.inviteOnly.title}
              onPress={() => selectEventType(EventType.InviteOnly)}
            />
          </View>
        );

      case 1:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepSubtitle}>{copy.create.wizard.category.subtitle}</Text>
            {EVENT_CATEGORIES.map((category) => (
              <SelectableOptionCard
                key={category.id}
                selected={form.category === category.id}
                title={category.label}
                onPress={() => updateField('category', category.id)}
              />
            ))}
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepSubtitle}>{copy.create.wizard.details.subtitle}</Text>
            <Input
              error={fieldErrors.title}
              label={copy.create.wizard.details.titleLabel}
              placeholder={copy.create.wizard.details.titlePlaceholder}
              value={form.title}
              onChangeText={(value) => updateField('title', value)}
            />
            <Input
              error={fieldErrors.description}
              label={copy.create.wizard.details.descriptionLabel}
              multiline
              numberOfLines={4}
              placeholder={copy.create.wizard.details.descriptionPlaceholder}
              style={styles.multilineInput}
              value={form.description}
              onChangeText={(value) => updateField('description', value)}
            />
            <View style={styles.coverPlaceholder}>
              <Text style={styles.coverLabel}>{copy.create.wizard.details.coverLabel}</Text>
              <Text style={styles.coverHint}>{copy.create.wizard.details.coverPlaceholder}</Text>
            </View>
            <Input
              label={copy.create.wizard.details.tagsLabel}
              placeholder={copy.create.wizard.details.tagsPlaceholder}
              value={tagsInput}
              onChangeText={setTagsInput}
            />
            <Text style={styles.helperText}>{copy.create.wizard.details.tagsHint}</Text>
            <Input
              label={copy.create.wizard.details.dressCodeLabel}
              placeholder={copy.create.wizard.details.dressCodePlaceholder}
              value={form.dressCode}
              onChangeText={(value) => updateField('dressCode', value)}
            />
            <Input
              keyboardType="number-pad"
              label={copy.create.wizard.details.ageLimitLabel}
              placeholder={copy.create.wizard.details.ageLimitPlaceholder}
              value={String(form.ageLimit)}
              onChangeText={(value) => {
                const parsed = Number.parseInt(value, 10);
                updateField('ageLimit', Number.isFinite(parsed) ? parsed : 18);
              }}
            />
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepSubtitle}>{copy.create.wizard.schedule.subtitle}</Text>
            <Input
              error={fieldErrors.date}
              label={copy.create.wizard.schedule.dateLabel}
              placeholder={copy.create.wizard.schedule.datePlaceholder}
              value={form.date}
              onChangeText={(value) => updateField('date', value)}
            />
            <Input
              error={fieldErrors.startTime}
              label={copy.create.wizard.schedule.startTimeLabel}
              placeholder={copy.create.wizard.schedule.startTimePlaceholder}
              value={form.startTime}
              onChangeText={(value) => updateField('startTime', value)}
            />
            <Input
              error={fieldErrors.endTime}
              label={copy.create.wizard.schedule.endTimeLabel}
              placeholder={copy.create.wizard.schedule.endTimePlaceholder}
              value={form.endTime}
              onChangeText={(value) => updateField('endTime', value)}
            />
            <Input
              error={fieldErrors.city}
              label={copy.create.wizard.schedule.cityLabel}
              placeholder={copy.create.wizard.schedule.cityPlaceholder}
              value={form.city}
              onChangeText={(value) => updateField('city', value)}
            />
            <Input
              error={fieldErrors.locationName}
              label={copy.create.wizard.schedule.areaLabel}
              placeholder={copy.create.wizard.schedule.areaPlaceholder}
              value={form.locationName}
              onChangeText={(value) => updateField('locationName', value)}
            />
            <Input
              label={copy.create.wizard.schedule.addressLabel}
              placeholder={copy.create.wizard.schedule.addressPlaceholder}
              value={form.address}
              onChangeText={(value) => updateField('address', value)}
            />
            <Text style={styles.helperText}>{copy.create.wizard.schedule.addressHiddenHint}</Text>
          </View>
        );

      case 4:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepSubtitle}>{copy.create.wizard.rules.subtitle}</Text>
            <Input
              error={fieldErrors.capacity}
              keyboardType="number-pad"
              label={copy.create.wizard.rules.capacityLabel}
              placeholder={copy.create.wizard.rules.capacityPlaceholder}
              value={String(form.capacity)}
              onChangeText={(value) => {
                const parsed = Number.parseInt(value, 10);
                updateField('capacity', Number.isFinite(parsed) ? parsed : 0);
              }}
            />
            <ToggleField
              description={copy.create.wizard.rules.approvalRequiredHint}
              disabled={form.eventType === EventType.InviteOnly}
              label={copy.create.wizard.rules.approvalRequired}
              value={form.approvalRequired}
              onValueChange={(value) => updateField('approvalRequired', value)}
            />
            <ToggleField
              description={copy.create.wizard.rules.reEntryAllowedHint}
              label={copy.create.wizard.rules.reEntryAllowed}
              value={form.reEntryAllowed}
              onValueChange={(value) => updateField('reEntryAllowed', value)}
            />
            {form.eventType === EventType.Paid ? (
              <>
                <Input
                  error={fieldErrors.price}
                  keyboardType="decimal-pad"
                  label={copy.create.wizard.rules.priceLabel}
                  placeholder={copy.create.wizard.rules.pricePlaceholder}
                  value={form.price != null ? String(form.price) : ''}
                  onChangeText={(value) => {
                    const parsed = Number.parseFloat(value);
                    updateField('price', Number.isFinite(parsed) ? parsed : null);
                  }}
                />
                <Input
                  label={copy.create.wizard.rules.currencyLabel}
                  placeholder={copy.create.wizard.rules.currencyPlaceholder}
                  value={form.currency}
                  onChangeText={(value) => updateField('currency', value.toUpperCase())}
                />
              </>
            ) : null}
            <Input
              label={copy.create.wizard.rules.guestNoteLabel}
              multiline
              numberOfLines={3}
              placeholder={copy.create.wizard.rules.guestNotePlaceholder}
              style={styles.multilineInput}
              value={form.guestNote ?? ''}
              onChangeText={(value) => updateField('guestNote', value)}
            />
          </View>
        );

      default:
        return null;
    }
  };

  const isLastStep = step === totalSteps - 1;

  return (
    <ScreenContainer padded={false}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={textStyles.titleL}>{copy.create.screen.title}</Text>
          <TextButton label={copy.common.cancel} onPress={handleCancel} />
        </View>
        <Text style={styles.stepTitle}>{stepTitle}</Text>
        <StepProgressBar currentStep={step} totalSteps={totalSteps} />
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {renderStep()}
      </ScrollView>

      {isLastStep ? (
        <View style={styles.footer}>
          <SecondaryButton label={copy.create.form.back} onPress={prevStep} />
          <View style={styles.publishActions}>
            <SecondaryButton label={copy.create.form.saveDraft} onPress={handleSaveDraft} />
            <PrimaryButton
              label={copy.create.form.publish}
              loading={isSubmitting}
              onPress={() => void handlePublish()}
            />
          </View>
        </View>
      ) : (
        <FormStepNav
          nextDisabled={false}
          showBack={step > 0}
          style={styles.stepNav}
          onBack={step > 0 ? prevStep : undefined}
          onNext={() => {
            const moved = nextStep();
            if (!moved) {
              scrollRef.current?.scrollTo({ y: 0, animated: true });
              Alert.alert(copy.errors.validationFailed, copy.create.wizard.validation.fixStep);
            }
          }}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  stepTitle: {
    ...textStyles.sectionHeader,
    color: colors.accentSoft,
  },
  scroll: {
    gap: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  stepContent: {
    gap: spacing.xl,
  },
  stepSubtitle: {
    ...textStyles.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  multilineInput: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  coverPlaceholder: {
    borderRadius: borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  coverLabel: {
    ...textStyles.label,
  },
  coverHint: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  helperText: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginTop: -spacing.sm,
  },
  footer: {
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surfaceGlass,
  },
  publishActions: {
    gap: spacing.md,
  },
  stepNav: {
    paddingHorizontal: spacing.lg,
  },
});
