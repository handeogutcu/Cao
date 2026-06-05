export const eventCopy = {
  eventCard: {
    host: 'Host: {name}',
    locationTime: '{city} • {time}',
  },
  eventDetail: {
    loading: 'Loading event…',
    unavailable: {
      title: 'Event unavailable',
      description: 'This event could not be loaded.',
    },
    sections: {
      about: 'About',
      host: 'Host',
      guestsGoing: 'Guests going',
    },
    shareMessage: 'Check out {eventTitle} on {brandName}: {url}',
    approvalNotice: 'This event requires host approval before your ticket is issued.',
    inviteOnlyApprovalNotice:
      'Invite code required. Enter your code to ask to join — the host approves every guest before your ticket is issued.',
    inviteOnlyNoApprovalNotice:
      'Invite code required. Enter your code to join — guests with a valid code receive a ticket immediately.',
    location: {
      label: 'Location',
      lockedMessage: 'Exact address unlocks after approval',
    },
    rules: {
      label: 'Event Rules',
      dressCode: 'Dress code: {dressCode}',
      ageLimit: 'Age {ageLimit}+',
      reEntryAllowed: 'Re-entry allowed',
      noReEntry: 'No re-entry',
    },
    cta: {
      viewTicket: 'View Ticket',
      pendingApproval: 'Request Pending',
      requestRejected: 'Access Declined',
      joinWaitlist: 'Join Waitlist',
      requestAccess: 'Request Access',
      requestInvite: 'Ask to Join',
      join: 'Join',
      expired: 'Expired',
    },
    inviteCode: {
      enter: 'Enter Invite Code',
      placeholder: 'Invite code',
      invalid: 'Invalid invite code.',
      lockedTitle: 'Invite required',
      lockedDescription:
        'Enter your invite code to continue. After that, you can ask to join and wait for host approval.',
      shareLink: 'Share invite link',
      regenerate: 'Generate new code',
      copyCode: 'Copy code',
      codeLabel: 'Invite code',
      linkLabel: 'Invite link',
      regenerateSuccess: 'A new invite code has been generated.',
    },
    inviteGuest: {
      nameSheetTitle: 'Your name for this event',
      nameSheetDescription:
        'Enter how you want to appear to the host. You can create a full profile later.',
      nameLabel: 'Display name',
      namePlaceholder: 'Your name',
      nameRequired: 'Enter your name to continue.',
    },
    goingCount: {
      withCapacity: '{going} / {capacity} going',
      only: '{going} going',
    },
    rsvpConfirmation: {
      pending: {
        title: 'Request sent',
        description:
          "Your profile is now waiting for host approval. You'll be notified when the host responds.",
      },
      guestPending: {
        title: 'Request sent',
        description:
          "You're on the guest list while the host reviews your request. We'll keep this update on this device.",
      },
      guestAccountHint:
        'Sign in to edit your name, change how you participate, or create your profile.',
      rejected: {
        title: 'Access Declined',
        description: 'The host did not approve this request.',
      },
      confirmed: {
        title: "You're in!",
        description: 'Your spot is confirmed. View your ticket or share the invite with friends.',
      },
    },
    hostProfilePlaceholder: 'Host profiles will open here in production.',
    openInMaps: 'Open in Maps',
  },

  eventType: {
    inviteOnly: 'Invite Only',
    fallback: 'Event',
  },

  invite: {
    title: 'Invite Guests',
    description: 'Share invite links and track guest referrals for your events.',
    comingSoon: 'Invite sharing will connect in production.',
  },
} as const;
