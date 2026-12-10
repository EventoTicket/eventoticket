import Router from '@koa/router'
import { isDbConnected } from './db.js'

export const router = new Router({ prefix: '/api/v1' })

router.get('/health', (ctx) => {
  ctx.status = isDbConnected() ? 200 : 503
  ctx.body = { status: isDbConnected() ? 'ok' : 'unavailable' }
})

// Branchez ici les routes de vos modules.
