import mongoose from 'mongoose'

// Liste fixe, définie côté serveur : pas de collection dédiée.
export const CATEGORIES = ['concert', 'party', 'festival', 'show', 'conference']
export const EVENT_STATUSES = ['draft', 'published']

// Champs figés une fois l'événement publié.
export const FROZEN_WHEN_PUBLISHED = ['startsAt', 'endsAt', 'venue', 'address']

const addressSchema = new mongoose.Schema(
  {
    street: { type: String, required: true, maxlength: 200 },
    postalCode: { type: String, required: true, match: /^[0-9]{5}$/ },
    city: { type: String, required: true, maxlength: 100 },
  },
  { _id: false },
)

const eventSchema = new mongoose.Schema(
  {
    // Le module catalog garde une copie du nom de l'organisation : il n'a pas besoin
    // de lire la collection des utilisateurs, et pourra devenir un service à part.
    organizerId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    organizationName: { type: String, required: true },

    title: { type: String, required: true, minlength: 3, maxlength: 120 },
    description: { type: String, required: true, maxlength: 2000 },
    category: { type: String, required: true, enum: CATEGORIES },
    venue: { type: String, required: true, maxlength: 120 },
    address: { type: addressSchema, required: true },
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true },
    priceInCents: { type: Number, required: true, min: 100, max: 100_000 },
    capacity: { type: Number, required: true, min: 1, max: 10_000 },

    // Places vendues ou gardées par une réservation en attente.
    // Toujours modifié par une mise à jour conditionnelle (fiche 5 et fiche 7),
    // jamais par « lire puis écrire ».
    reservedSeats: { type: Number, required: true, default: 0, min: 0 },

    status: { type: String, required: true, enum: EVENT_STATUSES, default: 'draft' },
    imageUrl: { type: String, default: null },
  },
  { timestamps: true },
)

// La liste publique : publiés, non passés, triés par date de début.
eventSchema.index({ status: 1, endsAt: 1, startsAt: 1 })
eventSchema.index({ organizerId: 1, startsAt: 1 })

eventSchema.virtual('availableSeats').get(function () {
  return Math.max(this.capacity - this.reservedSeats, 0)
})

export const Event = mongoose.model('Event', eventSchema)

export function isPast(event, now = new Date()) {
  return event.endsAt <= now
}

// Vue publique : ni état, ni capacité, ni identifiant de l'organisateur.
export function formatPublicEvent(event) {
  return {
    id: event.id,
    title: event.title,
    organizationName: event.organizationName,
    description: event.description,
    category: event.category,
    venue: event.venue,
    address: {
      street: event.address.street,
      postalCode: event.address.postalCode,
      city: event.address.city,
    },
    startsAt: event.startsAt.toISOString(),
    endsAt: event.endsAt.toISOString(),
    priceInCents: event.priceInCents,
    availableSeats: event.availableSeats,
    imageUrl: event.imageUrl ?? null,
  }
}

// Vue de l'organisateur : la vue publique, avec l'état et la capacité.
export function formatOrganizerEvent(event) {
  return {
    ...formatPublicEvent(event),
    status: event.status,
    capacity: event.capacity,
  }
}
