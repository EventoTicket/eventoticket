import { verifyAccessToken } from './tokens.js'

// Qui appelle ? Lit le jeton d'accès de l'en-tête Authorization.
// En cas d'échec : 401 (l'en-tête WWW-Authenticate est ajouté par le gestionnaire d'erreurs).
export async function authenticate(ctx, next) {
  const [scheme, token] = ctx.get('Authorization').split(' ')
  if (scheme !== 'Bearer' || !token) {
    ctx.throw(401, "Jeton d'accès manquant")
  }

  let payload
  try {
    payload = verifyAccessToken(token)
  } catch {
    ctx.throw(401, "Jeton d'accès invalide ou expiré", {
      headers: { 'WWW-Authenticate': 'Bearer error="invalid_token"' },
    })
  }

  ctx.state.user = { id: payload.sub, role: payload.role }
  await next()
}

// Ce rôle a-t-il le droit ? À placer après authenticate.
export const requireRole = (role) => async (ctx, next) => {
  if (ctx.state.user.role !== role) {
    ctx.throw(403, 'Rôle insuffisant pour cette action')
  }
  await next()
}
