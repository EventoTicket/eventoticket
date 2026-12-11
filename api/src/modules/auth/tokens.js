import jwt from 'jsonwebtoken'
import { config } from '../../config.js'

const ALGORITHM = 'HS256'

export const REFRESH_COOKIE_NAME = 'refreshToken'
export const REFRESH_COOKIE_PATH = '/api/v1/access-tokens'
const REFRESH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

// Les deux jetons ont chacun leur secret et un champ "type" :
// l'un ne peut pas être accepté à la place de l'autre.

export function createAccessToken(user) {
  const payload = { type: 'access', role: user.role }
  return jwt.sign(payload, config.jwtAccessSecret, {
    algorithm: ALGORITHM,
    subject: user.id,
    expiresIn: '15m',
  })
}

export function createRefreshToken(user) {
  const payload = { type: 'refresh' }
  return jwt.sign(payload, config.jwtRefreshSecret, {
    algorithm: ALGORITHM,
    subject: user.id,
    expiresIn: '7d',
  })
}

// Vérifient la signature, l'algorithme, l'expiration et le type.
// Lèvent une erreur si l'un d'eux ne convient pas.

export function verifyAccessToken(token) {
  const payload = jwt.verify(token, config.jwtAccessSecret, { algorithms: [ALGORITHM] })
  if (payload.type !== 'access') {
    throw new Error("Ce n'est pas un jeton d'accès")
  }
  return payload
}

export function verifyRefreshToken(token) {
  const payload = jwt.verify(token, config.jwtRefreshSecret, { algorithms: [ALGORITHM] })
  if (payload.type !== 'refresh') {
    throw new Error("Ce n'est pas un jeton de rafraîchissement")
  }
  return payload
}

// Le cookie est HttpOnly, Secure, SameSite=Strict et limité au chemin de renouvellement.
const refreshCookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  path: REFRESH_COOKIE_PATH,
}

// Koa refuse d'envoyer un cookie Secure sur une connexion HTTP.
// En local, l'API tourne en HTTP : on indique aux cookies que la connexion
// est sûre. Chrome et Firefox acceptent un cookie Secure sur localhost.
export function setRefreshCookie(ctx, token) {
  ctx.cookies.secure = true
  ctx.cookies.set(REFRESH_COOKIE_NAME, token, {
    ...refreshCookieOptions,
    maxAge: REFRESH_COOKIE_MAX_AGE_MS,
  })
}

// Une valeur vide efface le cookie (date d'expiration dans le passé).
export function clearRefreshCookie(ctx) {
  ctx.cookies.secure = true
  ctx.cookies.set(REFRESH_COOKIE_NAME, null, refreshCookieOptions)
}
