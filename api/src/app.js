import Koa from 'koa'
import { bodyParser } from '@koa/bodyparser'
import respond from 'koa-respond'
import { router } from './router.js'

export const app = new Koa()

// À ajouter en premier : votre gestionnaire d'erreurs.
app.use(bodyParser({ jsonLimit: '10kb' }))
app.use(respond())
app.use(router.routes())
app.use(router.allowedMethods())
