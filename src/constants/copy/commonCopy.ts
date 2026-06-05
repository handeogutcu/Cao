import { BRAND_INVITE_BASE_URL, BRAND_NAME, BRAND_PILLARS, BRAND_TAGLINE } from '@/constants/brand';

/** Replace `{key}` placeholders in copy templates. */
export function formatCopy(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export const commonCopy = {
  brand: {
    name: BRAND_NAME,
    tagline: BRAND_TAGLINE,
    pillars: BRAND_PILLARS,
  },

  common: {
    loading: 'Loading…',
    continueBrowsing: 'Continue as Guest',
    continueAsGuest: 'Continue as Guest',
    getStarted: 'Get Started',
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
    all: 'All',
    clear: 'Clear',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    copyLink: 'Copy Link',
    shareInvite: 'Share Invite',
    backToHome: 'Back to Home',
    viewEvent: 'View Event',
  },

  navigation: {
    hostProfilePlaceholder: 'Host profiles will open here in production.',
    joinWaitlistPlaceholder: 'Waitlist requests will be connected in production.',
    recenterPlaceholder: 'Live map recenter will be connected in production.',
    invoicePlaceholder: 'Invoice details will open here in production.',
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
    explore: 'Explore',
    create: 'Create',
    profile: 'Profile',
  },

  splash: {
    getStarted: 'Get Started',
    subtitle: 'Discover. Connect. Experience.',
  },

  onboarding: {
    slides: [
      {
        title: 'Find unforgettable experiences',
        body: 'Curated events, private parties, and real connections.',
      },
      {
        title: 'Host your own night',
        body: 'Create public or private events, manage guests and scan QR entries.',
      },
      {
        title: 'Join events',
        body: 'Tickets, invites and enjoy your time.',
      },
    ],
    skip: 'Skip',
    next: 'Next',
    continue: 'Continue',
    getStarted: 'Get Started',
  },

  auth: {
    signInRequired: 'Sign in required',
    welcomeBack: 'Welcome back to Ćao',
    createAccountTitle: 'Create your Ćao account',
    loginOrSignUp: 'Login or sign up to continue',
    signInHint: 'Sign in to unlock tickets, hosting, and private events.',
    joinHeadline: 'Join Ćao',
    joinDescription:
      'Create your profile, request access to events, save favorites, and host your own experiences.',
    termsPrivacy: 'By continuing, you agree to our Terms & Privacy',
    mockAuthHint: 'Mock auth accepts any email and password.',
    continueWithGoogle: 'Continue with Google',
    continueWithApple: 'Continue with Apple',
    continueWithEmail: 'Continue with Email',
    emailLogin: 'Email login',
    noAccountPrompt: "Don't have an account?",
    signUpLink: 'Sign up',
    hasAccountPrompt: 'Already have an account?',
    signInLink: 'Sign in',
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

  save: {
    save: 'Save Event',
    remove: 'Remove from saved',
  },
} as const;
