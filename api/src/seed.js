import argon2 from 'argon2'
import { config } from './config.js'
import { connectDb, disconnectDb } from './db.js'
import { User } from './modules/auth/user.model.js'

const seedPassword = process.env.SEED_PASSWORD
if (!seedPassword || seedPassword.length < 12) {
  throw new Error('SEED_PASSWORD doit être défini dans .env (12 caractères au moins)')
}

await connectDb(config.mongoUri)

// Remet la base dans l'état de l'annexe B du cahier des charges.
// Les événements, réservations et billets seront ajoutés avec leurs modules.
await User.deleteMany({})

const passwordHash = await argon2.hash(seedPassword)

await User.create([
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

console.log('Données de démonstration créées')
await disconnectDb()
