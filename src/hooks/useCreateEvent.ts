import { useCallback, useMemo, useState } from 'react';

import { copy } from '@/constants/copy';
import { EventCategory, EventType, EventVisibility } from '@/types/enums';
import type { CreateEventForm } from '@/types/models';
import { createEvent } from '@/services/eventService';
import { useAuthStore } from '@/store/authStore';
import { useCreateEventStore } from '@/store/createEventStore';

export const CREATE_EVENT_STEPS = 5;

export const CREATE_EVENT_STEP_TITLES = [
  copy.create.wizard.steps.access,
  copy.create.wizard.steps.category,
  copy.create.wizard.steps.details,
  copy.create.wizard.steps.schedule,
  copy.create.wizard.steps.rules,
] as const;

const DEFAULT_FORM: CreateEventForm = {
  eventType: EventType.Free,
  category: EventCategory.HouseParty,
  title: '',
  description: '',
  coverImage: null,
  date: '',
  startTime: '',
  endTime: '',
  city: '',
  locationName: '',
  address: '',
  hideAddressUntilApproval: true,
  autoUnlockHoursBefore: null,
  capacity: 50,
  dressCode: '',
  ageLimit: 21,
  visibility: EventVisibility.Public,
  feedVisible: true,
  approvalRequired: false,
  reEntryAllowed: false,
  tags: [],
  guestNote: '',
};

function parseTagsInput(value: string): string[] {
  return value
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function tagsToInput(tags: string[] | undefined): string {
  return tags?.join(', ') ?? '';
}

export function validateCreateEventStep(
  step: number,
  form: CreateEventForm,
): Partial<Record<keyof CreateEventForm | 'tagsInput', string>> {
  const errors: Partial<Record<keyof CreateEventForm | 'tagsInput', string>> = {};
  const validation = copy.create.wizard.validation;

  if (step === 2) {
    if (!form.title.trim()) {
      errors.title = validation.titleRequired;
    }
    if (!form.description.trim()) {
      errors.description = validation.descriptionRequired;
    }
  }

  if (step === 3) {
    if (!form.date.trim()) {
      errors.date = validation.dateRequired;
    }
    if (!form.startTime.trim()) {
      errors.startTime = validation.startTimeRequired;
    }
    if (!form.endTime.trim()) {
      errors.endTime = validation.endTimeRequired;
    }
    if (!form.city.trim()) {
      errors.city = validation.cityRequired;
    }
    if (!form.locationName.trim()) {
      errors.locationName = validation.areaRequired;
    }
  }

  if (step === 4) {
    if (!form.capacity || form.capacity < 1) {
      errors.capacity = validation.capacityRequired;
    }
  }

  return errors;
}

export function validateCreateEventForm(
  form: CreateEventForm,
): Partial<Record<keyof CreateEventForm | 'tagsInput', string>> {
  return {
    ...validateCreateEventStep(2, form),
    ...validateCreateEventStep(3, form),
    ...validateCreateEventStep(4, form),
  };
}

export function useCreateEvent() {
  const hostId = useAuthStore((state) => state.user?.id ?? 'user-current');
  const [form, setForm] = useState<CreateEventForm>(DEFAULT_FORM);
  const [tagsInput, setTagsInput] = useState('');
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof CreateEventForm | 'tagsInput', string>>
  >({});

  const updateField = useCallback(<K extends keyof CreateEventForm>(
    key: K,
    value: CreateEventForm[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!(key in current)) {
        return current;
      }
      const next = { ...current };
      delete next[key as keyof typeof next];
      return next;
    });
  }, []);

  const selectEventType = useCallback((eventType: EventType) => {
    setForm((current) => ({
      ...current,
      eventType,
      visibility:
        eventType === EventType.InviteOnly ? EventVisibility.InviteOnly : EventVisibility.Public,
      approvalRequired:
        eventType === EventType.InviteOnly
          ? current.eventType === EventType.InviteOnly
            ? current.approvalRequired
            : true
          : current.eventType === EventType.InviteOnly
            ? false
            : current.approvalRequired,
      feedVisible: eventType === EventType.InviteOnly ? current.feedVisible : true,
      hideAddressUntilApproval: true,
    }));
  }, []);

  const setFeedVisible = useCallback((feedVisible: boolean) => {
    updateField('feedVisible', feedVisible);
  }, [updateField]);

  const validateCurrentStep = useCallback(() => {
    const errors = validateCreateEventStep(step, form);
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }, [form, step]);

  const nextStep = useCallback(() => {
    if (!validateCurrentStep()) {
      return false;
    }
    setStep((current) => Math.min(current + 1, CREATE_EVENT_STEPS - 1));
    return true;
  }, [validateCurrentStep]);

  const prevStep = useCallback(() => {
    setStep((current) => Math.max(0, current - 1));
    setFieldErrors({});
  }, []);

  const reset = useCallback(() => {
    setForm(DEFAULT_FORM);
    setTagsInput('');
    setStep(0);
    setError(null);
    setFieldErrors({});
    useCreateEventStore.getState().resetForm();
  }, []);

  const buildPayload = useCallback((): CreateEventForm => {
    return {
      ...form,
      tags: parseTagsInput(tagsInput),
      guestNote: form.guestNote?.trim() ?? '',
      hideAddressUntilApproval: form.address.trim().length > 0 ? form.hideAddressUntilApproval : false,
    };
  }, [form, tagsInput]);

  const saveDraft = useCallback(() => {
    const payload = buildPayload();
    useCreateEventStore.getState().updateForm({
      ...payload,
      tags: payload.tags,
    });
    useCreateEventStore.getState().setStep(step);
    setForm(payload);
    return { success: true as const };
  }, [buildPayload, step]);

  const hydrateDraft = useCallback(() => {
    const draft = useCreateEventStore.getState().form;
    const draftStep = useCreateEventStore.getState().currentStep;
    if (!draft.title && !draft.description && !draft.city) {
      return;
    }
    setForm({ ...DEFAULT_FORM, ...draft });
    setTagsInput(tagsToInput(draft.tags));
    setStep(Math.min(draftStep, CREATE_EVENT_STEPS - 1));
  }, []);

  const publish = useCallback(async () => {
    const payload = buildPayload();
    const errors = validateCreateEventForm(payload);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.title || errors.description) {
        setStep(2);
      } else if (
        errors.date ||
        errors.startTime ||
        errors.endTime ||
        errors.city ||
        errors.locationName
      ) {
        setStep(3);
      } else {
        setStep(4);
      }
      return { success: false as const, error: copy.errors.validationFailed };
    }

    setIsSubmitting(true);
    setError(null);

    const result = await createEvent(payload, hostId);
    setIsSubmitting(false);

    if (result.error) {
      setError(result.error.message);
      return { success: false as const, error: result.error.message };
    }

    reset();
    return { success: true as const, event: result.data };
  }, [buildPayload, hostId, reset]);

  const stepTitle = useMemo(() => CREATE_EVENT_STEP_TITLES[step] ?? '', [step]);

  return {
    form,
    tagsInput,
    step,
    stepTitle,
    totalSteps: CREATE_EVENT_STEPS,
    isSubmitting,
    error,
    fieldErrors,
    updateField,
    setTagsInput,
    selectEventType,
    setFeedVisible,
    validateCurrentStep,
    nextStep,
    prevStep,
    reset,
    saveDraft,
    hydrateDraft,
    publish,
  };
}
