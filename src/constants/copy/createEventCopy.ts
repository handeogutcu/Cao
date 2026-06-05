export const createEventCopy = {
  create: {
    hub: {
      title: 'Host',
      createEvent: '+ Create Event',
      noHostedEvent: 'Create or select a hosted event first.',
    },
    gate: {
      headline: 'Host unforgettable events',
      description:
        'Create your account to publish parties, manage guests, approve requests, and scan tickets at the door.',
    },
    screen: {
      title: 'Create Event',
    },
    edit: {
      title: 'Edit Event',
      success: 'Event updated.',
      deleteEvent: 'Delete Event',
    },
    form: {
      back: 'Back',
      next: 'Continue',
      skip: 'Skip',
      publish: 'Publish',
      saveDraft: 'Save Draft',
      saveChanges: 'Save Changes',
    },
    wizard: {
      steps: {
        access: 'Event Access',
        category: 'Category',
        details: 'Event Details',
        schedule: 'Date & Location',
        rules: 'Guest Rules & Publish',
      },
      access: {
        subtitle: 'Choose how guests join your event.',
        open: {
          title: 'Open Event',
          description: 'Discoverable event with optional host approval.',
        },
        inviteOnly: {
          title: 'Invite Only',
          description:
            'Guests always need an invite code. Host approval is optional — turn it on if you want to review guests before issuing tickets.',
        },
        feedVisibility: {
          subtitle: 'Where should this invite-only event appear?',
          visible: {
            title: 'Visible on feed',
            description:
              'Guests can discover the event on the feed. They must enter an invite code to join — open requests are not accepted.',
          },
          hidden: {
            title: 'Hidden from feed',
            description:
              'Not shown on the public feed. Guests need an invite code to view the event and join.',
          },
        },
      },
      category: {
        subtitle: 'Pick the vibe that best matches your event.',
      },
      details: {
        subtitle: 'Tell guests what to expect.',
        titleLabel: 'Event title',
        titlePlaceholder: 'Sunset Villa Session',
        descriptionLabel: 'Short description',
        descriptionPlaceholder: 'Describe the atmosphere, music, and crowd.',
        coverLabel: 'Cover image',
        coverPlaceholder: 'Cover image upload coming soon',
        tagsLabel: 'Tags',
        tagsPlaceholder: 'rooftop, house, sunset',
        tagsHint: 'Separate tags with commas.',
        dressCodeLabel: 'Dress code',
        dressCodePlaceholder: 'Smart casual',
        ageLimitLabel: 'Age limit',
        ageLimitPlaceholder: '21',
      },
      schedule: {
        subtitle: 'When and where it happens.',
        dateLabel: 'Date',
        datePlaceholder: '2026-06-14',
        startTimeLabel: 'Start time',
        startTimePlaceholder: '22:00',
        endTimeLabel: 'End time',
        endTimePlaceholder: '03:00',
        cityLabel: 'City',
        cityPlaceholder: 'Dubai',
        areaLabel: 'Approximate area',
        areaPlaceholder: 'Marina rooftop',
        addressLabel: 'Exact address',
        addressPlaceholder: 'Full street address',
        addressHiddenHint: 'Exact address stays hidden until guests are approved.',
      },
      rules: {
        subtitle: 'Set capacity and guest rules before publishing.',
        capacityLabel: 'Capacity',
        capacityPlaceholder: '50',
        guestNoteLabel: 'Guest note',
        guestNotePlaceholder: 'Share arrival instructions or house rules.',
        approvalRequired: 'Approval required',
        approvalRequiredHint: 'Review guests before issuing tickets.',
        reEntryAllowed: 'Re-entry allowed',
        reEntryAllowedHint: 'Guests can leave and return during the event.',
      },
      validation: {
        titleRequired: 'Event title is required.',
        descriptionRequired: 'Description is required.',
        dateRequired: 'Date is required.',
        startTimeRequired: 'Start time is required.',
        endTimeRequired: 'End time is required.',
        cityRequired: 'City is required.',
        areaRequired: 'Approximate area is required.',
        capacityRequired: 'Capacity must be at least 1.',
        fixStep: 'Complete the required fields on this step before continuing.',
      },
      draft: {
        title: 'Draft saved',
        message: 'Your event draft was saved locally. You can continue editing anytime.',
      },
      publish: {
        title: 'Event published',
        message: 'Your event is live in the app. Manage it from Host Dashboard.',
        goToDashboard: 'Go to Host Dashboard',
      },
    },
  },

  editEvent: {
    comingSoon: 'Event editing will be available in a future update.',
  },
} as const;
