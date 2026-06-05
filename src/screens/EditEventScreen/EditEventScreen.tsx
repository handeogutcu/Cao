import { Alert, ScrollView } from 'react-native';

import { ContentColumn, EmptyState, LoadingState, ScreenContainer } from '@/components';
import { copy } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { screenLayoutStyles } from '@/constants/screenLayout';
import { useEditEvent } from '@/hooks/useEditEvent';
import { BasicInfoStep } from '@/screens/create-event/components/BasicInfoStep';
import { CategoryStep } from '@/screens/create-event/components/CategoryStep';
import { CreateEventFooter } from '@/screens/create-event/components/CreateEventFooter';
import { CreateEventStepIndicator } from '@/screens/create-event/components/CreateEventStepIndicator';
import { createEventScreenStyles } from '@/screens/create-event/components/createEventStepStyles';
import { DateLocationStep } from '@/screens/create-event/components/DateLocationStep';
import { EventTypeStep } from '@/screens/create-event/components/EventTypeStep';
import { RulesPublishStep } from '@/screens/create-event/components/RulesPublishStep';
import type { EditEventScreenProps } from '@/types/navigation';

export function EditEventScreen({ navigation, route }: EditEventScreenProps) {
  const { eventId } = route.params;
  const {
    form,
    tagsInput,
    step,
    stepTitle,
    totalSteps,
    isLoading,
    isSubmitting,
    error,
    fieldErrors,
    updateField,
    setTagsInput,
    selectEventType,
    setFeedVisible,
    nextStep,
    prevStep,
    saveChanges,
    removeEvent,
  } = useEditEvent(eventId);

  const handleCancel = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(ROUTES.CreateHub);
  };

  const handleNext = () => {
    if (!nextStep()) {
      Alert.alert(copy.errors.validationFailed, copy.create.wizard.validation.fixStep);
    }
  };

  const handleSave = async () => {
    const result = await saveChanges();
    if (!result.success) {
      Alert.alert(copy.errors.validationFailed, result.error);
      return;
    }

    Alert.alert(copy.create.edit.title, copy.create.edit.success, [
      {
        text: copy.profile.host.title,
        onPress: () => {
          navigation.navigate(ROUTES.CreateHub);
        },
      },
    ]);
  };

  const handleDelete = () => {
    Alert.alert(copy.navigation.deleteEventTitle, copy.navigation.deleteEventMessage, [
      { text: copy.common.cancel, style: 'cancel' },
      {
        text: copy.common.delete,
        style: 'destructive',
        onPress: () => {
          void (async () => {
            const result = await removeEvent();
            if (!result.success) {
              Alert.alert(copy.create.edit.title, result.error);
              return;
            }

            navigation.navigate(ROUTES.CreateHub);
          })();
        },
      },
    ]);
  };

  const renderStep = () => {
    if (!form) {
      return null;
    }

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
          <DateLocationStep fieldErrors={fieldErrors} form={form} onUpdateField={updateField} />
        );
      case 4:
        return (
          <RulesPublishStep fieldErrors={fieldErrors} form={form} onUpdateField={updateField} />
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <LoadingState message={copy.common.loading} />
      </ScreenContainer>
    );
  }

  if (error || !form) {
    return (
      <ScreenContainer scrollable>
        <EmptyState
          actionLabel={copy.common.back}
          description={error ?? copy.errors.eventNotFound}
          title={copy.create.edit.title}
          onAction={handleCancel}
        />
      </ScreenContainer>
    );
  }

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
          title={copy.create.edit.title}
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
        mode="edit"
        step={step}
        onBack={prevStep}
        onNext={handleNext}
        onPublish={() => void handleSave()}
        onSaveDraft={() => {}}
        onDelete={handleDelete}
      />
    </ScreenContainer>
  );
}
