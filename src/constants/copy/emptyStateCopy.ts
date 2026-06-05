export const emptyStateCopy = {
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
} as const;
