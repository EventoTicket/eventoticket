import Joi from 'joi'
import { ROLES } from './user.model.js'

const name = Joi.string().trim().min(1).max(50).required()

// tlds: false accepte les domaines comme eventoticket.test (données de démonstration).
const email = Joi.string().trim().lowercase().email({ tlds: false }).max(254).required()

export const registerSchema = Joi.object({
  firstName: name,
  lastName: name,
  email,
  password: Joi.string().min(12).max(128).required(),
  role: Joi.string().valid(...ROLES).required(),
  organizationName: Joi.when('role', {
    is: 'organizer',
    then: Joi.string().trim().min(2).max(100).required(),
    otherwise: Joi.forbidden(),
  }),
})

export const loginSchema = Joi.object({
  email,
  password: Joi.string().max(128).required(),
})
