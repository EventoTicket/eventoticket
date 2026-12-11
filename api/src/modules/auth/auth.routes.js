import Router from '@koa/router'
import { validate } from '../../middlewares/validate.js'
import { authenticate } from './auth.middlewares.js'
import { registerSchema, loginSchema } from './auth.schemas.js'
import * as auth from './auth.controller.js'

export const authRouter = new Router()

authRouter.post('/users', validate('body', registerSchema), auth.register)
authRouter.get('/users/me', authenticate, auth.getMe)
authRouter.post('/tokens', validate('body', loginSchema), auth.login)
authRouter.delete('/tokens', auth.logout)
authRouter.post('/access-tokens', auth.refreshAccessToken)
