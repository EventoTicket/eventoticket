import Koa from 'koa'
import cors from '@koa/cors'
import { bodyParser } from '@koa/bodyparser'
import respond from 'koa-respond'
import { config } from './config.js'
import { errorHandler } from './middlewares/error-handler.js'
import { securityHeaders } from './middlewares/security-headers.js'
import { router } from './router.js'

export const app = new Koa()

app.use(errorHandler) // en premier : il entoure tout le reste
app.use(securityHeaders)
app.use(
  cors({
    origin: config.clientOrigin, // seul le client est autorisé
    credentials: true, // pour le cookie de rafraîchissement
    exposeHeaders: ['Location', 'Retry-After'],
  }),
)
app.use(bodyParser({ enableTypes: ['json'], jsonLimit: '10kb' }))
app.use(respond())
app.use(router.routes())
app.use(router.allowedMethods()) // 405 avec l'en-tête Allow
