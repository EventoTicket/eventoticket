import argon2 from 'argon2'
import { User, formatUser } from './user.model.js'
import {
  createAccessToken,
  createRefreshToken,
  verifyRefreshToken,
  setRefreshCookie,
  clearRefreshCookie,
  REFRESH_COOKIE_NAME,
} from './tokens.js'
import { checkLoginAllowed, recordLoginFailure, resetLoginFailures } from './login-limiter.js'

// Haché utilisé quand l'e-mail est inconnu : la vérification prend alors le même temps
// que pour un vrai compte, et la réponse ne trahit pas l'existence de l'adresse.
const DUMMY_PASSWORD_HASH = await argon2.hash('mot-de-passe-factice')

// POST /users
export async function register(ctx) {
  const { password, ...data } = ctx.request.body
  const passwordHash = await argon2.hash(password)

  let user
  try {
    user = await User.create({ ...data, passwordHash })
  } catch (error) {
    // 11000 : index unique violé, l'e-mail existe déjà.
    if (error.code === 11000) {
      ctx.throw(409, 'Adresse e-mail déjà utilisée')
    }
    throw error
  }

  ctx.set('Location', '/api/v1/users/me')
  ctx.created(formatUser(user))
}

// POST /tokens
export async function login(ctx) {
  const { email, password } = ctx.request.body
  checkLoginAllowed(ctx, email)

  const user = await User.findOne({ email })
  const passwordHash = user ? user.passwordHash : DUMMY_PASSWORD_HASH
  const passwordIsValid = await argon2.verify(passwordHash, password)

  if (!user || !passwordIsValid) {
    recordLoginFailure(ctx, email)
    ctx.throw(401, 'Adresse e-mail ou mot de passe incorrect')
  }

  resetLoginFailures(ctx, email)
  setRefreshCookie(ctx, createRefreshToken(user))
  ctx.created({ accessToken: createAccessToken(user) })
}

// POST /access-tokens
export async function refreshAccessToken(ctx) {
  const token = ctx.cookies.get(REFRESH_COOKIE_NAME)
  if (!token) {
    ctx.throw(401, 'Jeton de rafraîchissement manquant')
  }

  let payload
  try {
    payload = verifyRefreshToken(token)
  } catch {
    ctx.throw(401, 'Jeton de rafraîchissement invalide ou expiré')
  }

  const user = await User.findById(payload.sub)
  if (!user) {
    ctx.throw(401, 'Compte introuvable')
  }

  ctx.created({ accessToken: createAccessToken(user) })
}

// DELETE /tokens
// Les jetons sont sans état : on efface le cookie, et le jeton d'accès
// déjà émis reste valable jusqu'à son expiration (15 minutes au plus).
export async function logout(ctx) {
  clearRefreshCookie(ctx)
  ctx.noContent()
}

// GET /users/me
export async function getMe(ctx) {
  const user = await User.findById(ctx.state.user.id)
  if (!user) {
    ctx.throw(401, 'Compte introuvable')
  }
  ctx.ok(formatUser(user))
}
