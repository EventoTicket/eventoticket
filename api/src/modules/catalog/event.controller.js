import { paginate } from '../../lib/pagination.js'
import { User } from '../auth/user.model.js'
import {
  Event,
  FROZEN_WHEN_PUBLISHED,
  isPast,
  formatPublicEvent,
  formatOrganizerEvent,
} from './event.model.js'

// Comparaison insensible à la casse pour le filtre par ville (« lyon » = « Lyon »).
const CASE_INSENSITIVE = { locale: 'fr', strength: 2 }

// Tri explicite et stable : date de début, puis identifiant pour départager.
const BY_START_DATE = { startsAt: 1, _id: 1 }

// GET /events
export async function listEvents(ctx) {
  const { city, category, page, limit } = ctx.state.query

  const filter = { status: 'published', endsAt: { $gt: new Date() } }
  if (city) filter['address.city'] = city
  if (category) filter.category = category

  const { items, meta } = await paginate(Event, {
    filter,
    sort: BY_START_DATE,
    page,
    limit,
    collation: city ? CASE_INSENSITIVE : undefined,
  })
  ctx.ok({ data: items.map(formatPublicEvent), meta })
}

// GET /events/:id
// Un brouillon répond 404 ; un événement passé reste consultable.
export async function getEvent(ctx) {
  const event = await Event.findOne({ _id: ctx.params.id, status: 'published' })
  if (!event) {
    ctx.throw(404, 'Événement introuvable')
  }
  ctx.ok(formatPublicEvent(event))
}

// POST /events
export async function createEvent(ctx) {
  const organizer = await User.findById(ctx.state.user.id)
  if (!organizer) {
    ctx.throw(401, 'Compte introuvable')
  }

  // Seuls les champs validés par Joi sont repris : le statut, les places réservées
  // et l'organisateur sont fixés par le serveur.
  const event = await Event.create({
    ...ctx.request.body,
    organizerId: organizer._id,
    organizationName: organizer.organizationName,
    status: 'draft',
    reservedSeats: 0,
  })

  ctx.set('Location', `/api/v1/users/me/events/${event.id}`)
  ctx.created(formatOrganizerEvent(event))
}

// GET /users/me/events
export async function listMyEvents(ctx) {
  const { page, limit } = ctx.state.query
  const { items, meta } = await paginate(Event, {
    filter: { organizerId: ctx.state.user.id },
    sort: BY_START_DATE,
    page,
    limit,
  })
  ctx.ok({ data: items.map(formatOrganizerEvent), meta })
}

// GET /users/me/events/:id
// L'événement d'un autre répond 404 : on ne révèle pas son existence.
export async function getMyEvent(ctx) {
  const event = await findOwnEvent(ctx)
  ctx.ok(formatOrganizerEvent(event))
}

// PATCH /events/:id
export async function updateEvent(ctx) {
  const event = await findOwnEvent(ctx)
  const now = new Date()
  const changes = { ...ctx.request.body }

  if (isPast(event, now)) {
    ctx.throw(409, 'Un événement passé ne peut plus être modifié')
  }

  if (event.status === 'published') {
    // Les dates, le lieu et l'adresse sont figés : renvoyer la même valeur est toléré.
    const frozen = FROZEN_WHEN_PUBLISHED.filter(
      (field) => field in changes && !isSameValue(event[field], changes[field]),
    )
    if (frozen.length > 0) {
      ctx.throw(409, `Champs figés sur un événement publié : ${frozen.join(', ')}`)
    }
    for (const field of FROZEN_WHEN_PUBLISHED) delete changes[field]
    // Déjà publié : rien à changer, et aucun retour en brouillon possible.
    delete changes.status
  }

  // Les dates sont vérifiées ensemble, avec les valeurs déjà enregistrées.
  const startsAt = changes.startsAt ?? event.startsAt
  const endsAt = changes.endsAt ?? event.endsAt
  if (endsAt <= startsAt) {
    ctx.throw(400, 'Données invalides', {
      errors: [{ field: 'endsAt', message: '"endsAt" doit être postérieure à "startsAt"' }],
    })
  }

  if (changes.status === 'published' && startsAt <= now) {
    ctx.throw(409, 'Impossible de publier un événement dont la date de début est dépassée')
  }

  // Mise à jour conditionnelle : si une réservation arrive entre la lecture et l'écriture,
  // la capacité ne peut pas passer sous les places vendues ou réservées.
  // Le statut lu fait aussi partie de la condition (publication simultanée).
  const filter = { _id: event._id, organizerId: event.organizerId, status: event.status }
  if (changes.capacity !== undefined) {
    filter.reservedSeats = { $lte: changes.capacity }
  }

  const updated = await Event.findOneAndUpdate(
    filter,
    { $set: changes },
    { returnDocument: 'after', runValidators: true },
  )

  if (!updated) {
    if (changes.capacity !== undefined) {
      ctx.throw(409, 'La capacité ne peut pas descendre sous les places vendues ou réservées')
    }
    ctx.throw(409, "L'événement a été modifié entre-temps, réessayez")
  }

  ctx.ok(formatOrganizerEvent(updated))
}

async function findOwnEvent(ctx) {
  const event = await Event.findOne({ _id: ctx.params.id, organizerId: ctx.state.user.id })
  if (!event) {
    ctx.throw(404, 'Événement introuvable')
  }
  return event
}

function isSameValue(current, next) {
  if (current instanceof Date) {
    return current.getTime() === new Date(next).getTime()
  }
  if (current && typeof current === 'object') {
    return ['street', 'postalCode', 'city'].every((key) => current[key] === next[key])
  }
  return current === next
}
