// Données d'exemple, aux formats de l'annexe C du cahier des charges.
// Elles servent à afficher les pages : remplacez-les par vos stores, puis supprimez ce dossier.

export const demoOrganizer = {
  id: 'u_123',
  firstName: 'Camille',
  lastName: 'Martin',
  email: 'organizer1@eventoticket.test',
  role: 'organizer',
  organizationName: 'Collectif Hangar',
}

const nightElectro = {
  id: 'e_456',
  title: 'Nuit électro',
  organizationName: 'Collectif Hangar',
  description:
    'Six heures de musique électronique.\nTrois artistes se succèdent au Hangar, sur deux scènes, jusqu’au bout de la nuit.',
  category: 'party',
  venue: 'Le Hangar',
  address: { street: '12 rue des Docks', postalCode: '69002', city: 'Lyon' },
  startsAt: '2027-04-17T21:00:00Z',
  endsAt: '2027-04-18T03:00:00Z',
  priceInCents: 1800,
  availableSeats: 142,
  imageUrl: null,
}

export const demoEvents = [
  nightElectro,
  {
    ...nightElectro,
    id: 'e_457',
    title: 'Les Voix du fleuve',
    category: 'concert',
    venue: 'La Péniche',
    address: { street: '4 quai de la Fosse', postalCode: '44000', city: 'Nantes' },
    startsAt: '2027-05-07T18:30:00Z',
    endsAt: '2027-05-07T22:00:00Z',
    priceInCents: 2400,
    availableSeats: 36,
  },
  {
    ...nightElectro,
    id: 'e_458',
    title: 'Plein Air Festival',
    category: 'festival',
    venue: 'Parc des Rives',
    address: { street: '1 allée des Platanes', postalCode: '33000', city: 'Bordeaux' },
    startsAt: '2027-06-12T12:00:00Z',
    endsAt: '2027-06-13T22:00:00Z',
    priceInCents: 4900,
    availableSeats: 0,
  },
]

const organizerFields = { status: 'published', capacity: 200 }

export const demoOrganizerEvents = [
  { ...demoEvents[0], ...organizerFields },
  {
    ...nightElectro,
    id: 'e_459',
    title: 'Rencontres du Web',
    description: 'Une journée de conférences et d’ateliers autour du développement web.',
    category: 'conference',
    venue: 'La Halle',
    address: { street: '8 rue de la Gare', postalCode: '35000', city: 'Rennes' },
    startsAt: '2027-09-23T07:00:00Z',
    endsAt: '2027-09-23T16:00:00Z',
    priceInCents: 3500,
    availableSeats: 120,
    status: 'draft',
    capacity: 120,
  },
  { ...demoEvents[2], status: 'published', capacity: 800 },
]

export const demoMeta = { page: 1, limit: 20, total: 3, totalPages: 1 }

const eventSummary = ({ id, title, venue, address, startsAt, endsAt }) => ({
  id,
  title,
  venue,
  address,
  startsAt,
  endsAt,
})

export const demoBooking = {
  id: 'b_789',
  event: eventSummary(nightElectro),
  quantity: 2,
  unitPriceInCents: 1800,
  totalInCents: 3600,
  status: 'pending',
  billingAddress: null,
  createdAt: new Date().toISOString(),
  expiresAt: new Date(Date.now() + 10 * 60000).toISOString(),
}

const ticket = {
  id: 't_012',
  code: '9f2c7a41d8e34b0fa6c15e7d2b90c3aa',
  bookingId: 'b_789',
  holder: { firstName: 'Alex', lastName: 'Durand' },
  event: eventSummary(nightElectro),
}

export const demoTickets = {
  upcoming: [ticket, { ...ticket, id: 't_013', code: '4b8e1d0c7a2f49e6b3d5c9a1f8027e64' }],
  past: [
    {
      ...ticket,
      id: 't_001',
      code: '1a7f3c9e5b2d48a0c6e4f9b8d3a21c75',
      event: {
        ...eventSummary(demoEvents[1]),
        startsAt: '2026-09-18T18:30:00Z',
        endsAt: '2026-09-18T22:00:00Z',
      },
    },
  ],
}
