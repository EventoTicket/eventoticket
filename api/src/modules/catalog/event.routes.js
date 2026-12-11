import Router from '@koa/router'
import { validate } from '../../middlewares/validate.js'
import { authenticate, requireRole } from '../auth/auth.middlewares.js'
import {
  createEventSchema,
  updateEventSchema,
  eventIdSchema,
  listEventsQuerySchema,
  listMyEventsQuerySchema,
} from './event.schemas.js'
import * as events from './event.controller.js'

export const catalogRouter = new Router()

const organizerOnly = [authenticate, requireRole('organizer')]
const eventId = validate('params', eventIdSchema)

// Public
catalogRouter.get('/events', validate('query', listEventsQuerySchema), events.listEvents)
catalogRouter.get('/events/:id', eventId, events.getEvent)

// Organisateur
catalogRouter.post('/events', ...organizerOnly, validate('body', createEventSchema), events.createEvent)
catalogRouter.patch(
  '/events/:id',
  ...organizerOnly,
  eventId,
  validate('body', updateEventSchema),
  events.updateEvent,
)
catalogRouter.get(
  '/users/me/events',
  ...organizerOnly,
  validate('query', listMyEventsQuerySchema),
  events.listMyEvents,
)
catalogRouter.get('/users/me/events/:id', ...organizerOnly, eventId, events.getMyEvent)
