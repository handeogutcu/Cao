import { useEffect } from 'react';
import { Alert, ScrollView } from 'react-native';

import { ContentColumn, ScreenContainer } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { useCreateEvent } from '@/hooks/useCreateEvent';
import { BasicInfoStep } from '@/screens/create-event/components/BasicInfoStep';
import { CategoryStep } from '@/screens/create-event/components/CategoryStep';
import { CreateEventFooter } from '@/screens/create-event/components/CreateEventFooter';
import { CreateEventStepIndicator } from '@/screens/create-event/components/CreateEventStepIndicator';
import { createEventScreenStyles } from '@/screens/create-event/components/createEventStepStyles';
import { DateLocationStep } from '@/screens/create-event/components/DateLocationStep';
import { EventTypeStep } from '@/screens/create-event/components/EventTypeStep';
import { RulesPublishStep } from '@/screens/create-event/components/RulesPublishStep';
import type { CreateEventScreenProps } from '@/types/navigation';

export function CreateEventScreen({ navigation }: CreateEventScreenProps) {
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
    setFeedVisible,
    nextStep,
    prevStep,
    hydrateDraft,
    saveDraft,
    publish,
  } = useCreateEvent();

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

  const handleNext = () => {
    if (!nextStep()) {
      Alert.alert(copy.errors.validationFailed, copy.create.wizard.validation.fixStep);
    }
  };

  const handleSaveDraft = () => {
    saveDraft();
    Alert.alert(copy.create.wizard.draft.title, copy.create.wizard.draft.message);
  };

  const handlePublish = async () => {
    const result = await publish();
    if (!result.success) {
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
        text: copy.profile.host.title,
        onPress: () => {
          navigation.navigate(ROUTES.CreateHub);
        },
      },
    ]);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <EventTypeStep
            feedVisible={form.feedVisible}
            selectedEventType={form.eventType}
            onFeedVisibleChange={setFeedVisible}
            onSelectEventType={selectEventType}
          />
        );
      case 1:
        return (
          <CategoryStep
            selectedCategory={form.category}
            onSelectCategory={(category) => updateField('category', category)}
          />
        );
      case 2:
        return (
          <BasicInfoStep
            fieldErrors={fieldErrors}
            form={form}
            tagsInput={tagsInput}
            onTagsInputChange={setTagsInput}
            onUpdateField={updateField}
          />
        );
      case 3:
        return (
          <DateLocationStep
            fieldErrors={fieldErrors}
            form={form}
            onUpdateField={updateField}
          />
        );
      case 4:
        return (
          <RulesPublishStep
            fieldErrors={fieldErrors}
            form={form}
            onUpdateField={updateField}
          />
        );
      default:
        return null;
    }
  };

  return (
    <ScreenContainer
      contentStyle={createEventScreenStyles.screenBody}
      edges={['top']}
      padded={false}
    >
      <ContentColumn style={screenLayoutStyles.contentColumn}>
        <CreateEventStepIndicator
          step={step}
          stepTitle={stepTitle}
          totalSteps={totalSteps}
          onCancel={handleCancel}
        />
      </ContentColumn>
      <ScrollView
        contentContainerStyle={createEventScreenStyles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={createEventScreenStyles.scrollView}
      >
        <ContentColumn style={screenLayoutStyles.contentColumn}>{renderStep()}</ContentColumn>
      </ScrollView>
      <CreateEventFooter
        isLastStep={step === totalSteps - 1}
        isSubmitting={isSubmitting}
        step={step}
        onBack={prevStep}
        onNext={handleNext}
        onPublish={() => void handlePublish()}
        onSaveDraft={handleSaveDraft}
      />
    </ScreenContainer>
  );
}
