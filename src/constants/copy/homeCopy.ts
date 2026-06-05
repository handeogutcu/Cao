export const homeCopy = {
  homeFeed: {
    loading: 'Loading events…',
    searchPlaceholder: 'Search parties, hosts, cities…',
    searchDefaultPlaceholder: 'Search events',
    sections: {
      nearYou: 'Near You',
      privateParties: 'Private Parties',
      beachParties: 'Beach Parties',
      villaParties: 'Villa Parties',
      yachtParties: 'Yacht / Boat Parties',
      afterParties: 'After Parties',
    },
    filters: {
      tonight: 'Tonight',
      weekend: 'Weekend',
      thisWeekend: 'This Weekend',
      inviteOnly: 'Invite',
      villa: 'Villa',
      yacht: 'Yacht',
      beach: 'Beach',
      rooftop: 'Rooftop',
      networking: 'Networking',
    },
    cities: ['Dubai', 'Mykonos', 'Ibiza', 'London', 'New York', 'Los Angeles'],
    empty: {
      title: 'No events found',
      description: 'Nothing nearby yet. Try another city or explore the map.',
    },
    accessibility: {
      focusSearch: 'Focus search',
      openSearch: 'Open search',
      openNotifications: 'Open notifications',
      openMap: 'Open map',
      chooseCity: 'Choose city',
    },
    mapLabel: 'Map',
    citySelector: {
      title: 'Choose city',
    },
    searchModal: {
      title: 'Search',
      message: 'Advanced search is coming soon. You will be able to filter by party, host, city, and more.',
    },
    search: {
      title: 'Search',
      noResults: {
        title: 'No events found',
        description: 'Try another keyword or explore the map.',
      },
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
} as const;
