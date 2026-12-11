// En-têtes de sécurité posés sur toutes les réponses.
export async function securityHeaders(ctx, next) {
  ctx.set('X-Content-Type-Options', 'nosniff')
  ctx.set('X-Frame-Options', 'DENY')
  ctx.set('Referrer-Policy', 'no-referrer')
  await next()
}
