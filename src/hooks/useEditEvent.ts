import { useCallback, useEffect, useMemo, useState } from 'react';

import { copy } from '@/constants/copy';
import { EventType, EventVisibility } from '@/types/enums';
import type { CreateEventForm } from '@/types/models';
import { deleteEvent, getEventById, updateEvent } from '@/services/eventService';
import { mockEventToCreateEventForm } from '@/utils/eventFormMappers';

import {
  CREATE_EVENT_STEP_TITLES,
  CREATE_EVENT_STEPS,
  validateCreateEventForm,
  validateCreateEventStep,
} from './useCreateEvent';

function parseTagsInput(value: string): string[] {
  return value
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function tagsToInput(tags: string[] | undefined): string {
  return tags?.join(', ') ?? '';
}

export function useEditEvent(eventId: string) {
  const [form, setForm] = useState<CreateEventForm | null>(null);
  const [tagsInput, setTagsInput] = useState('');
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof CreateEventForm | 'tagsInput', string>>
  >({});

  useEffect(() => {
    let cancelled = false;

    const loadEvent = async () => {
      setIsLoading(true);
      setError(null);

      const result = await getEventById(eventId);

      if (cancelled) {
        return;
      }

      if (result.error || !result.data) {
        setError(result.error?.message ?? copy.errors.eventNotFound);
        setForm(null);
        setIsLoading(false);
        return;
      }

      const mapped = mockEventToCreateEventForm(result.data);
      setForm(mapped);
      setTagsInput(tagsToInput(mapped.tags));
      setStep(0);
      setFieldErrors({});
      setIsLoading(false);
    };

    void loadEvent();

    return () => {
      cancelled = true;
    };
  }, [eventId]);

  const updateField = useCallback(<K extends keyof CreateEventForm>(
    key: K,
    value: CreateEventForm[K],
  ) => {
    setForm((current) => (current ? { ...current, [key]: value } : current));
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
    setForm((current) => {
      if (!current) {
        return current;
      }

      return {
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
      };
    });
  }, []);

  const setFeedVisible = useCallback((feedVisible: boolean) => {
    updateField('feedVisible', feedVisible);
  }, [updateField]);

  const validateCurrentStep = useCallback(() => {
    if (!form) {
      return false;
    }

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

  const buildPayload = useCallback((): CreateEventForm | null => {
    if (!form) {
      return null;
    }

    return {
      ...form,
      tags: parseTagsInput(tagsInput),
      guestNote: form.guestNote?.trim() ?? '',
      hideAddressUntilApproval:
        form.address.trim().length > 0 ? form.hideAddressUntilApproval : false,
    };
  }, [form, tagsInput]);

  const saveChanges = useCallback(async () => {
    const payload = buildPayload();
    if (!payload) {
      return { success: false as const, error: copy.errors.eventNotFound };
    }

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

    const result = await updateEvent(eventId, payload);
    setIsSubmitting(false);

    if (result.error) {
      setError(result.error.message);
      return { success: false as const, error: result.error.message };
    }

    return { success: true as const, event: result.data };
  }, [buildPayload, eventId]);

  const removeEvent = useCallback(async () => {
    setIsSubmitting(true);
    setError(null);

    const result = await deleteEvent(eventId);
    setIsSubmitting(false);

    if (result.error) {
      setError(result.error.message);
      return { success: false as const, error: result.error.message };
    }

    return { success: true as const };
  }, [eventId]);

  const stepTitle = useMemo(() => CREATE_EVENT_STEP_TITLES[step] ?? '', [step]);

  return {
    form,
    tagsInput,
    step,
    stepTitle,
    totalSteps: CREATE_EVENT_STEPS,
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
  };
}
