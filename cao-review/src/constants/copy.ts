import { BRAND_INVITE_BASE_URL, BRAND_NAME, BRAND_PILLARS, BRAND_TAGLINE } from '@/constants/brand';

/** Replace `{key}` placeholders in copy templates. */
export function formatCopy(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export const copy = {
  brand: {
    name: BRAND_NAME,
    tagline: BRAND_TAGLINE,
    pillars: BRAND_PILLARS,
  },

  common: {
    loading: 'Loading…',
    continueBrowsing: 'Continue browsing',
    goBack: 'Go back',
    share: 'Share',
    seeAll: 'See all',
    or: 'or',
    free: 'Free',
    back: 'Back',
    continue: 'Continue',
    skip: 'Skip',
    exploreOnMap: 'Explore on Map',
    exploreMore: 'Explore More',
    clearFilters: 'Clear filters',
    logIn: 'Log In',
    signUp: 'Sign Up',
    createAccount: 'Create Account',
    signIn: 'Sign In',
    approve: 'Approve',
    reject: 'Reject',
    recommended: 'Recommended',
    upgrade: 'Upgrade',
    all: 'All',
    clear: 'Clear',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    copyLink: 'Copy Link',
    shareInvite: 'Share Invite',
    backToHome: 'Back to Home',
    viewEvent: 'View Event',
    managePlan: 'Manage Plan',
  },

  navigation: {
    hostProfilePlaceholder: 'Host profiles will open here in production.',
    reportEventPlaceholder: 'Report event will be connected in production.',
    joinWaitlistPlaceholder: 'Waitlist requests will be connected in production.',
    recenterPlaceholder: 'Live map recenter will be connected in production.',
    revenuePlaceholder: 'Revenue analytics will be connected in production.',
    invoicePlaceholder: 'Invoice details will open here in production.',
    paymentMethodPlaceholder: 'Payment methods will be connected in production.',
    guestProfilePlaceholder: 'Guest profiles will open here in production.',
    scanQrPlaceholder: 'Camera scanning will be connected in production.',
    manualCodePlaceholder: 'Manual code entry will be connected in production.',
    editEventSavePlaceholder: 'Event editing will be connected in production.',
    editEventDeletePlaceholder: 'This event will be removed in production.',
    noHostedEvent: 'Create or publish an event first to use this tool.',
    copyInviteSuccess: 'Invite link copied to clipboard.',
    copyInviteFallback: 'Invite link: {url}',
    openMapsPlaceholder: 'External maps will open here in production.',
    refreshQrSuccess: 'QR token refreshed.',
    deleteEventTitle: 'Delete event?',
    deleteEventMessage: 'This action cannot be undone in production.',
  },

  polish: {
    animationFootnote: 'Full animations will ship in production.',
    loadingMap: 'Loading map…',
    loadingEvents: 'Loading events…',
    loadingProfile: 'Loading profile…',
    loadingDashboard: 'Loading dashboard…',
    loadingNotifications: 'Loading notifications…',
  },

  tabs: {
    home: 'Home',
    create: 'Create',
    tickets: 'Tickets',
    profile: 'Profile',
  },

  splash: {
    getStarted: 'Get Started',
  },

  onboarding: {
    slides: [
      {
        title: 'Find unforgettable experiences',
        body: 'Discover villa parties, rooftops, yachts, and invite-only nights curated for you.',
      },
      {
        title: 'Join curated private events',
        body: 'Request access to exclusive gatherings — every event is vetted and invite-first.',
      },
      {
        title: 'Get approved and enjoy safely',
        body: 'Hosts approve guests before addresses unlock. Your ticket, your QR, your night.',
      },
    ],
    skip: 'Skip',
    continue: 'Continue',
    getStarted: 'Get Started',
  },

  auth: {
    signInRequired: 'Sign in required',
    welcomeBack: 'Welcome back to Ćao',
    createAccountTitle: 'Create your Ćao account',
    signInHint: 'Sign in to unlock tickets, hosting, and private events.',
    joinHeadline: 'Join Ćao',
    joinDescription:
      'Create your profile, request access to events, save favorites, and host your own experiences.',
    termsPrivacy: 'By continuing, you agree to our Terms & Privacy',
    mockAuthHint: 'Mock auth accepts any email and password.',
    continueWithGoogle: 'Continue with Google',
    continueWithApple: 'Continue with Apple',
    continueWithEmail: 'Continue with Email',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: '••••••••',
    toggleToSignIn: 'Already have an account? Sign in',
    toggleToSignUp: "Don't have an account? Sign up",
    modal: {
      joinEvent: {
        title: 'Sign in to request access',
        description: 'Create an account so the host can review your request for {eventTitle}.',
      },
      requestAccess: {
        title: 'Sign in to request access',
        description: 'Request an invite to {eventTitle} after signing in.',
      },
      buyTicket: {
        title: 'Sign in to buy a ticket',
        description: 'Purchase your ticket for {eventTitle} after signing in.',
      },
      rsvp: {
        title: 'Sign in to RSVP',
        description: 'Confirm your spot at {eventTitle} with a free account.',
      },
      chatHost: {
        title: 'Sign in to message the host',
        description: 'Chat with the host of {eventTitle} after you sign in.',
      },
      unlockAddress: {
        title: 'Sign in to unlock the address',
        description: 'Exact location for {eventTitle} unlocks after sign-in and host approval.',
      },
      viewTicket: {
        title: 'Sign in to view your ticket',
        description: 'Access your approved ticket for {eventTitle}.',
      },
      viewQr: {
        title: 'Sign in to view your QR ticket',
        description: 'Your QR code for {eventTitle} is available after sign-in.',
      },
      saveFavorite: {
        title: 'Sign in to save favorites',
        description: 'Cloud-save {eventTitle} to your favorites after signing in.',
      },
      unlockTickets: {
        title: 'Unlock your tickets',
        description:
          'Sign in to view approved event tickets, QR entry passes, wallet access, and invite details.',
      },
    },
  },

  create: {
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
    },
    form: {
      back: 'Back',
      next: 'Continue',
      skip: 'Skip',
      publish: 'Publish',
      saveDraft: 'Save Draft',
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
        free: {
          title: 'Free',
          description: 'Open RSVP with optional host approval.',
        },
        paid: {
          title: 'Paid',
          description: 'Sell tickets and manage paid entry.',
        },
        inviteOnly: {
          title: 'Invite Only',
          description: 'Hidden from public feeds. Guests need an invite or approval.',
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
        subtitle: 'Set capacity, approval rules, and pricing.',
        capacityLabel: 'Capacity',
        capacityPlaceholder: '50',
        priceLabel: 'Ticket price',
        pricePlaceholder: '150',
        currencyLabel: 'Currency',
        currencyPlaceholder: 'USD',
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
        priceRequired: 'Price is required for paid events.',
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

  homeFeed: {
    loading: 'Loading events…',
    searchPlaceholder: 'Search parties, hosts, cities…',
    searchDefaultPlaceholder: 'Search events',
    sections: {
      trendingTonight: 'Trending Tonight',
      nearYou: 'Near You',
      villaParties: 'Villa Parties',
      yachtParties: 'Yacht Parties',
      beachEvents: 'Beach Events',
      rooftopParties: 'Rooftop Parties',
      concertsAfterparties: 'Concerts & Afterparties',
      networkingNights: 'Networking Nights',
    },
    filters: {
      tonight: 'Tonight',
      thisWeekend: 'This Weekend',
      free: 'Free',
      paid: 'Paid',
      villa: 'Villa',
      yacht: 'Yacht',
      beach: 'Beach',
      rooftop: 'Rooftop',
      networking: 'Networking',
    },
    cities: ['Dubai', 'Mykonos', 'Ibiza', 'London', 'New York', 'Los Angeles'],
    empty: {
      title: 'No events found',
      description: 'Nothing matches your search yet. Try another city or clear your filters.',
      action: 'Clear filters',
    },
    accessibility: {
      focusSearch: 'Focus search',
      openNotifications: 'Open notifications',
    },
    citySelector: {
      title: 'Choose city',
      message: 'Full city picker is coming soon. Tap Continue to cycle through featured cities.',
      continue: 'Continue',
    },
    searchModal: {
      title: 'Search',
      message: 'Advanced search filters are coming soon. Use the search field below to filter events by title, host, or city.',
    },
  },

  categories: {
    houseParty: 'House Party',
    villaParty: 'Villa Party',
    yachtParty: 'Yacht Party',
    beachEvent: 'Beach Event',
    rooftopParty: 'Rooftop Party',
    privateDinner: 'Private Dinner',
    concertAfterparty: 'Concert / Afterparty',
    networking: 'Networking',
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
    location: {
      label: 'Location',
      lockedMessage: 'Exact address unlocks after approval',
    },
    price: {
      label: 'Price',
      includesNote: 'Includes QR ticket and wallet pass',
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
      pendingApproval: 'Pending Approval',
      requestRejected: 'Rejected',
      joinWaitlist: 'Waitlist',
      joinEvent: 'Join Event',
      requestToJoin: 'Request Access',
      buyTicket: 'Request Access',
      requestAccess: 'Request Access',
    },
    goingCount: {
      withCapacity: '{going} / {capacity} going',
      only: '{going} going',
    },
    rsvpConfirmation: {
      pending: {
        title: 'Request sent',
        description: 'The host will review your request. Check Tickets for status updates.',
      },
      confirmed: {
        title: "You're in!",
        description: 'Your spot is confirmed. View your ticket or share the invite with friends.',
      },
    },
    hostProfilePlaceholder: 'Host profiles will open here in production.',
    reportEvent: 'Report Event',
    openInMaps: 'Open in Maps',
  },

  eventType: {
    free: 'Free',
    paid: 'Paid',
    inviteOnly: 'Invite Only',
    fallback: 'Event',
  },

  tickets: {
    loading: 'Loading tickets…',
    unlock: {
      title: 'Unlock your tickets',
      description:
        'Sign in to view approved event tickets, QR entry passes, wallet access, and invite details.',
      action: 'Unlock Tickets',
      exploreEvents: 'Explore Events',
    },
    sections: {
      approved: 'Approved Tickets',
      pending: 'Pending Requests',
      past: 'Past / Expired',
    },
    empty: {
      title: 'No tickets yet',
      description: 'Request access to an event and your approved passes will appear here.',
      action: 'Explore More',
    },
    fallbackEventTitle: 'Event ticket',
    card: {
      viewTicket: 'View Ticket',
      qrReady: 'QR ready',
    },
    detail: {
      notFound: 'Ticket not found',
      qrUnavailable: 'QR unavailable for this ticket status.',
      showQrAtEntrance: 'Show this QR at the entrance',
      shareInvite: 'Share Invite',
      locationPublic: 'Location visible',
      locationUnlocked: 'Exact address unlocked',
      locationLocked: 'Exact address unlocks after approval',
      approvalPending: 'Awaiting host approval',
      approvalApproved: 'Approved by host',
      approvalRejected: 'Not approved',
      approvalExpired: 'Ticket expired',
      approvalCancelled: 'Ticket cancelled',
      approvalUnknown: 'Status unknown',
      ticketStatusLabel: 'Ticket status',
      approvalStatusLabel: 'Approval',
      locationStatusLabel: 'Location status',
      qrPending: 'QR unlocks after host approval',
      qrRejected: 'Request rejected',
      qrCheckedIn: 'Already checked in',
      qrExpired: 'Ticket expired',
      qrCancelled: 'Ticket cancelled',
      qrRefreshEvery: 'QR refreshes every {seconds} seconds',
      scanNotYet: 'Not scanned yet',
      scanCheckedIn: 'Checked in at the entrance',
      scanPartial: 'Previously scanned',
      scans: 'Scans: {scanCount}/{maxScanCount}',
      securityTitle: 'Security',
      qrToken: 'QR token',
      qrExpires: 'Token expires',
      reEntryAllowed: 'Re-entry allowed',
      reEntryToken: 'Re-entry token',
      addAppleWallet: 'Add to Apple Wallet',
      addGoogleWallet: 'Add to Google Wallet',
      openInMaps: 'Open in Maps',
      refreshQr: 'Refresh QR',
    },
    status: {
      pending: 'Pending Approval',
      approved: 'Approved',
      rejected: 'Rejected',
      checkedIn: 'Checked In',
      expired: 'Expired',
      cancelled: 'Cancelled',
      waitlist: 'Waitlist',
    },
    qr: {
      refreshesAt: 'Refreshes at {expiresAt}',
      disabled: 'QR disabled',
    },
    wallet: {
      addApple: 'Add to Apple Wallet',
      addGoogle: 'Add to Google Wallet',
      added: 'Added to Wallet',
      productionAlert: 'Wallet integration will be connected in production.',
      placeholder: {
        title: 'Add to Wallet',
        description:
          '{brandName} wallet passes will be available in production. Your ticket is saved in the app.',
        backToTicket: 'Back to Ticket',
        continueToTickets: 'Continue to Tickets',
      },
    },
  },

  profile: {
    title: 'Profile',
    signedInHint: 'You are signed in with mock auth.',
    logout: 'Log Out',
    editProfile: 'Edit Profile',
    editProfilePlaceholder: 'Profile editing will be available in a future update.',
    usernameLabel: 'Username',
    cityLabel: 'City',
    stats: {
      eventsJoined: 'Events Joined',
      eventsHosted: 'Events Hosted',
      tickets: 'Tickets',
    },
    sections: {
      upcoming: 'Upcoming Events',
      past: 'Past Events',
      saved: 'Saved Events',
      shortcuts: 'Shortcuts',
    },
    shortcuts: {
      tickets: 'My Tickets',
      hostDashboard: 'Host Dashboard',
      subscription: 'Subscription',
      billing: 'Billing & Payments',
      myEvents: 'My Events',
      inviteFriends: 'Invite Friends',
    },
    empty: {
      upcoming: 'No upcoming events',
      past: 'No past events yet',
      saved: 'No saved events',
    },
    myEvents: {
      title: 'My Events',
      empty: 'Your hosted and joined events will live here.',
      hosted: 'Hosted Events',
      joined: 'Joined Events',
      pending: 'Pending Requests',
      past: 'Past Events',
    },
    hostDashboard: 'Host Dashboard',
    host: {
      title: 'Host Dashboard',
      planLabel: 'Current Host Plan',
      overview: 'Hosted Events Overview',
      active: 'Active Events',
      drafts: 'Draft Events',
      completed: 'Completed Events',
      pendingApprovals: 'Pending Approval Requests',
      approvedGuests: 'Approved Guests',
      noDrafts: 'No draft events yet.',
      noActive: 'No active events',
      noCompleted: 'No completed events yet.',
      noPending: 'No pending guests',
      createEvent: 'Create Event',
      guestList: 'Guest List',
      scanTickets: 'Scan Tickets',
      upgradePlan: 'Upgrade Plan',
      tools: 'Host Tools',
    },
    guestList: {
      title: 'Guest List',
      placeholder: 'Guest list will load here.',
      empty: 'No guests in this tab',
      vipLabel: 'VIP',
      regularLabel: 'Guest',
      tabs: {
        pending: 'Pending',
        approved: 'Approved',
        rejected: 'Rejected',
        checkedIn: 'Checked In',
      },
      rsvpStatus: 'RSVP',
      approvalStatus: 'Approval',
      actions: {
        approveTitle: 'Approve guest?',
        approveMessage: 'Approve {name} for this event?',
        approveSuccess: 'Guest approved.',
        rejectTitle: 'Reject guest?',
        rejectMessage: 'Reject {name} from this event?',
        rejectSuccess: 'Guest rejected.',
        checkInTitle: 'Mark checked in',
        checkInMessage: 'Check-in will be connected in production.',
        checkInSuccess: 'Guest marked as checked in.',
        removeTitle: 'Remove guest',
        removeMessage: 'Guest removal will be connected in production.',
        restoreTitle: 'Restore guest?',
        restoreMessage: 'Move {name} back to pending approval?',
        restoreSuccess: 'Guest restored to pending.',
        viewTicketTitle: 'View ticket',
        viewTicketMessage: 'Ticket details will open here in production.',
        reportTitle: 'Report guest',
        reportMessage: 'Reporting will be connected in production.',
        reportSuccess: 'Report submitted (mock).',
        blacklistTitle: 'Blacklist guest',
        blacklistMessage: 'Blacklist will be connected in production.',
        blacklistSuccess: 'Guest blacklisted (mock).',
        markCheckedIn: 'Mark Checked In',
        removeGuest: 'Remove',
        restore: 'Restore',
        viewTicket: 'View Ticket',
        report: 'Report',
        blacklist: 'Blacklist',
      },
    },
    ticketScanner: {
      title: 'Ticket Scanner',
      comingSoon: 'Ticket scanner coming soon',
      description:
        'Hosts will scan QR tickets at the door to check guests in. Camera scanning will be enabled in production.',
      placeholder: 'QR check-in scanner — coming in production',
    },
    subscription: 'Subscription',
    subscriptionScreen: {
      title: 'Host Subscription',
      subtitle: 'Choose a plan to unlock unlimited hosting.',
      paymentAlert: 'Payments will be connected in production.',
      currentPlan: 'Your current plan',
    },
    billing: 'Billing',
    billingScreen: {
      title: 'Billing',
      nextBilling: 'Next Billing Date',
      nextBillingPlaceholder: 'Jun 22, 2026 (placeholder)',
      history: 'Billing History',
      historyPlaceholder: 'Past invoices will appear here.',
      paymentMethod: 'Payment Method',
    },
    invite: 'Invite',
    verifiedMember: 'Verified Member',
    trustScore: {
      title: 'Trust Score',
      description: 'Based on attendance, ratings, and community reports',
    },
    reputation: {
      title: 'Reputation',
      rating: 'Rating',
      reports: 'Reports',
    },
    plan: {
      current: 'Current Plan',
      none: 'None',
      active: 'Active',
      cancelled: 'Cancelled',
      pastDue: 'Past Due',
      noPlan: 'No Plan',
    },
    revenue: {
      label: 'Total Revenue',
      placeholder: 'Revenue tracking coming soon',
    },
    payment: {
      empty: 'No payment method on file',
      placeholder: 'Payment methods will appear here',
    },
    capacity: {
      label: 'Capacity',
      count: '{goingCount} / {capacity}',
    },
    myEventsActions: {
      editEvent: 'Edit Event',
      createNewEvent: 'Create New Event',
    },
  },

  host: {
    verified: '✓ Verified Host',
    label: 'Host',
  },

  eventStatus: {
    draft: 'Draft',
    published: 'Published',
    live: 'Live',
    ended: 'Ended',
    cancelled: 'Cancelled',
  },

  map: {
    title: 'Explore Map',
    preview: 'Interactive map preview',
    comingSoon: 'Live map panning and GPS will connect in production.',
    recenter: 'Recenter',
    eventsNearby: '{count} events nearby',
    viewEvent: 'View Event',
    empty: {
      title: 'No events on the map',
      description: 'Try another city or clear your filters to discover more nights.',
    },
  },

  notifications: {
    title: 'Notifications',
    empty: 'All caught up',
    emptyDescription: 'Approval updates, invites, reminders, and address unlocks will appear here.',
  },

  invite: {
    title: 'Invite Guests',
    description: 'Share invite links and track guest referrals for your events.',
    comingSoon: 'Invite sharing will connect in production.',
  },

  editEvent: {
    comingSoon: 'Event editing will be available in a future update.',
  },

  save: {
    save: 'Save Event',
    remove: 'Remove from saved',
  },

  emptyStates: {
    noEventsFound: {
      title: 'No events found',
      description: 'Nothing matches your search yet. Try another city or clear your filters.',
      action: 'Clear filters',
    },
    noSavedEvents: {
      title: 'No saved events',
      description: 'Tap Save Event on any night you love — your shortlist lives here.',
      action: 'Explore More',
    },
    noTickets: {
      title: 'No tickets yet',
      description: 'Request access to an event and your approved passes will appear here.',
      action: 'Explore More',
    },
    noNotifications: {
      title: 'All caught up',
      description: 'Approval updates, invites, reminders, and address unlocks will appear here.',
    },
    noPendingGuests: {
      title: 'No pending guests',
      description: 'When someone requests access, they\'ll show up here for you to review.',
    },
    noHostedEvents: {
      title: 'No hosted events',
      description: 'Publish your first experience and manage guests from here.',
      action: 'Create Event',
    },
    noBillingHistory: {
      title: 'No billing history',
      description: 'Invoices and receipts will appear here once billing is connected.',
    },
    noJoinedEvents: {
      title: 'No joined events',
      description: 'Events you\'re approved for will show up here.',
      action: 'Explore More',
    },
    noUpcomingEvents: {
      title: 'No upcoming events',
      description: 'Your next approved nights will appear here.',
      action: 'Explore More',
    },
    noPastEvents: {
      title: 'No past events yet',
      description: 'After your first night out, past events will live here.',
    },
    noActiveEvents: {
      title: 'No active events',
      description: 'Publish or go live with an event to see it here.',
      action: 'Create Event',
    },
    noDraftEvents: {
      title: 'No draft events',
      description: 'Saved drafts will appear here while you finish your event details.',
    },
    noCompletedEvents: {
      title: 'No completed events yet',
      description: 'After your events wrap, they\'ll be archived here.',
    },
  },

  accessibility: {
    shareEvent: 'Share event',
  },

  helpers: {
    inviteUrl: BRAND_INVITE_BASE_URL,
  },

  errors: {
    signInFailed: 'Sign in failed.',
    signUpFailed: 'Sign up failed.',
    googleSignInFailed: 'Google sign-in failed.',
    appleSignInFailed: 'Apple sign-in failed.',
    signInRequired: 'Sign in required.',
    eventNotFound: 'Event not found.',
    validationFailed: 'Please complete all required fields.',
  },
} as const;

export type Copy = typeof copy;
