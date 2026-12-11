import Joi from 'joi'
import { paginationKeys } from '../../lib/pagination.js'
import { CATEGORIES } from './event.model.js'

const address = Joi.object({
  street: Joi.string().trim().min(1).max(200).required(),
  postalCode: Joi.string().pattern(/^[0-9]{5}$/).required(),
  city: Joi.string().trim().min(1).max(100).required(),
})

const fields = {
  title: Joi.string().trim().min(3).max(120),
  description: Joi.string().trim().min(1).max(2000),
  category: Joi.string().valid(...CATEGORIES),
  venue: Joi.string().trim().min(1).max(120),
  address,
  startsAt: Joi.date().iso(),
  endsAt: Joi.date().iso(),
  priceInCents: Joi.number().integer().min(100).max(100_000),
  capacity: Joi.number().integer().min(1).max(10_000),
}

// Tous les champs sont obligatoires dès la création : un brouillon n'est pas incomplet.
// Les champs inconnus (status, availableSeats, organizerId…) sont refusés.
export const createEventSchema = Joi.object({
  title: fields.title.required(),
  description: fields.description.required(),
  category: fields.category.required(),
  venue: fields.venue.required(),
  address: fields.address.required(),
  startsAt: fields.startsAt.required(),
  endsAt: fields.endsAt.greater(Joi.ref('startsAt')).required().messages({
    'date.greater': '"endsAt" doit être postérieure à "startsAt"',
  }),
  priceInCents: fields.priceInCents.required(),
  capacity: fields.capacity.required(),
})

// Les champs modifiés, ou { status: 'published' } pour publier.
// La cohérence des dates avec les valeurs enregistrées est vérifiée par le contrôleur.
export const updateEventSchema = Joi.object({
  ...fields,
  status: Joi.string().valid('published'),
}).min(1)

export const eventIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
})

export const listEventsQuerySchema = Joi.object({
  city: Joi.string().trim().min(1).max(100),
  category: Joi.string().valid(...CATEGORIES),
  ...paginationKeys,
})

export const listMyEventsQuerySchema = Joi.object(paginationKeys)
