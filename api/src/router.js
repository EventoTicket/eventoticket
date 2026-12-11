import Router from '@koa/router'
import { isDbConnected } from './db.js'
import { authRouter } from './modules/auth/auth.routes.js'
import { catalogRouter } from './modules/catalog/event.routes.js'

export const router = new Router({ prefix: '/api/v1' })

router.get('/health', (ctx) => {
  ctx.status = isDbConnected() ? 200 : 503
  ctx.body = { status: isDbConnected() ? 'ok' : 'unavailable' }
})

router.use(authRouter.routes())
router.use(catalogRouter.routes())
