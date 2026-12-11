import argon2 from 'argon2'
import { config } from './config.js'
import { connectDb, disconnectDb } from './db.js'
import { User } from './modules/auth/user.model.js'
import { Event } from './modules/catalog/event.model.js'

const seedPassword = process.env.SEED_PASSWORD
if (!seedPassword || seedPassword.length < 12) {
  throw new Error('SEED_PASSWORD doit être défini dans .env (12 caractères au moins)')
}

await connectDb(config.mongoUri)

// Remet la base dans l'état de l'annexe B du cahier des charges.
// Les réservations et billets seront ajoutés avec leurs modules.
await Promise.all([User.deleteMany({}), Event.deleteMany({})])

const passwordHash = await argon2.hash(seedPassword)

const [organizer1, organizer2] = await User.create([
  {
    firstName: 'Camille',
    lastName: 'Martin',
    email: 'organizer1@eventoticket.test',
    passwordHash,
    role: 'organizer',
    organizationName: 'Collectif Hangar',
  },
  {
    firstName: 'Lucas',
    lastName: 'Bernard',
    email: 'organizer2@eventoticket.test',
    passwordHash,
    role: 'organizer',
    organizationName: 'Théâtre des Lilas',
  },
  {
    firstName: 'Alex',
    lastName: 'Durand',
    email: 'user1@eventoticket.test',
    passwordHash,
    role: 'user',
  },
  {
    firstName: 'Léa',
    lastName: 'Petit',
    email: 'user2@eventoticket.test',
    passwordHash,
    role: 'user',
  },
])

await Event.create(buildEvents(organizer1, organizer2))

console.log('Données de démonstration créées')
await disconnectDb()

// ---------------------------------------------------------------- Événements

function buildEvents(organizer1, organizer2) {
  const DAY = 24 * 60 * 60 * 1000
  const HOUR = 60 * 60 * 1000
  // Dates relatives au jour du seed, arrondies à 20 h UTC.
  const today = new Date()
  today.setUTCHours(20, 0, 0, 0)
  const at = (days, durationHours) => ({
    startsAt: new Date(today.getTime() + days * DAY),
    endsAt: new Date(today.getTime() + days * DAY + durationHours * HOUR),
  })

  const venues = [
    { venue: 'Le Hangar', address: { street: '12 rue des Docks', postalCode: '69002', city: 'Lyon' } },
    { venue: 'La Cigale', address: { street: '120 boulevard de Rochechouart', postalCode: '75018', city: 'Paris' } },
    { venue: 'Le Rocher de Palmer', address: { street: '1 rue Aristide Briand', postalCode: '33150', city: 'Cenon' } },
    { venue: 'Le Grand Mix', address: { street: '5 place Notre-Dame', postalCode: '59200', city: 'Tourcoing' } },
    { venue: 'Le Bikini', address: { street: 'Rue Théodore Monod', postalCode: '31520', city: 'Ramonville' } },
    { venue: 'Le Transbordeur', address: { street: '3 boulevard de Stalingrad', postalCode: '69100', city: 'Villeurbanne' } },
    { venue: 'Le Dôme', address: { street: '48 avenue de Saint-Just', postalCode: '13004', city: 'Marseille' } },
    { venue: 'Stereolux', address: { street: '4 boulevard Léon Bureau', postalCode: '44200', city: 'Nantes' } },
  ]

  const programme = [
    ['Nuit électro', 'party', 'Six heures de musique électronique.'],
    ['Jazz au crépuscule', 'concert', 'Un quartet de jazz pour finir la journée.'],
    ['Festival des Lumières sonores', 'festival', 'Trois scènes et une vingtaine d\u2019artistes.'],
    ['Le Malade imaginaire', 'show', 'La comédie de Molière par une troupe locale.'],
    ['Conférence : le web en 2030', 'conference', 'Tendances et perspectives du développement web.'],
    ['Rock en cave', 'concert', 'Trois groupes de rock indépendant.'],
    ['Soirée années 80', 'party', 'Les tubes des années 80, toute la nuit.'],
    ['Stand-up : les nouveaux talents', 'show', 'Cinq humoristes, quinze minutes chacun.'],
    ['Rencontres de la sécurité API', 'conference', 'OWASP API Security Top 10, retours d\u2019expérience.'],
    ['Festival Folk & Bois', 'festival', 'Musiques traditionnelles et ateliers.'],
    ['Récital de piano', 'concert', 'Chopin, Debussy et Satie.'],
    ['Bal swing', 'party', 'Initiation à 20 h, bal à 21 h.'],
    ['Cirque contemporain', 'show', 'Acrobaties et jonglerie, dès 8 ans.'],
  ]

  const events = []

  // 25 publiés à venir, répartis entre les deux organisateurs, villes et catégories.
  for (let i = 0; i < 25; i++) {
    const [title, category, description] = programme[i % programme.length]
    const organizer = i % 2 === 0 ? organizer1 : organizer2
    events.push({
      title: i < programme.length ? title : `${title} (2e date)`,
      description,
      category,
      ...venues[i % venues.length],
      ...at(3 + i * 4, category === 'festival' ? 48 : 4),
      priceInCents: 1000 + (i % 6) * 500,
      capacity: 50 + (i % 5) * 100,
      status: 'published',
      organizerId: organizer._id,
      organizationName: organizer.organizationName,
    })
  }

  // 1 publié à une seule place, pour le scénario R1.
  events.push({
    title: 'Concert privé : dernière place',
    description: 'Une seule place disponible : pour tester deux réservations simultanées.',
    category: 'concert',
    ...venues[0],
    ...at(10, 2),
    priceInCents: 2500,
    capacity: 1,
    status: 'published',
    organizerId: organizer1._id,
    organizationName: organizer1.organizationName,
  })

  // 2 brouillons, un par organisateur.
  for (const [organizer, title] of [
    [organizer1, 'Brouillon : soirée de printemps'],
    [organizer2, 'Brouillon : lecture publique'],
  ]) {
    events.push({
      title,
      description: 'Événement en préparation, visible de son seul organisateur.',
      category: organizer === organizer1 ? 'party' : 'show',
      ...venues[organizer === organizer1 ? 0 : 1],
      ...at(60, 3),
      priceInCents: 1500,
      capacity: 100,
      status: 'draft',
      organizerId: organizer._id,
      organizationName: organizer.organizationName,
    })
  }

  // 2 passés (les billets payés de user1 seront ajoutés avec le module booking).
  for (const [organizer, title, days] of [
    [organizer1, 'Nuit électro : édition d\u2019automne', -30],
    [organizer2, 'Conférence : bilan de l\u2019année', -15],
  ]) {
    events.push({
      title,
      description: 'Événement passé, consultable par son identifiant.',
      category: organizer === organizer1 ? 'party' : 'conference',
      ...venues[organizer === organizer1 ? 0 : 1],
      ...at(days, 4),
      priceInCents: 2000,
      capacity: 150,
      reservedSeats: 2,
      status: 'published',
      organizerId: organizer._id,
      organizationName: organizer.organizationName,
    })
  }

  return events
}
