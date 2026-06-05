import { create } from 'zustand';

import type { CreateEventForm } from '@/types/models';
import { EventCategory, EventType, EventVisibility } from '@/types/enums';

const initialForm: CreateEventForm = {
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
  price: null,
  currency: 'USD',
  dressCode: '',
  ageLimit: 21,
  visibility: EventVisibility.Public,
  approvalRequired: false,
  reEntryAllowed: false,
  tags: [],
  guestNote: '',
};

interface CreateEventState {
  currentStep: number;
  totalSteps: number;
  form: CreateEventForm;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateForm: (partial: Partial<CreateEventForm>) => void;
  resetForm: () => void;
}

export const useCreateEventStore = create<CreateEventState>((set, get) => ({
  currentStep: 0,
  totalSteps: 5,
  form: { ...initialForm },
  setStep: (currentStep) => set({ currentStep }),
  nextStep: () => {
    const { currentStep, totalSteps } = get();
    if (currentStep < totalSteps - 1) {
      set({ currentStep: currentStep + 1 });
    }
  },
  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1 });
    }
  },
  updateForm: (partial) =>
    set((state) => ({
      form: { ...state.form, ...partial },
    })),
  resetForm: () => set({ currentStep: 0, form: { ...initialForm } }),
}));
