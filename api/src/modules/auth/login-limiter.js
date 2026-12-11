// Limite les échecs de connexion : après 5 échecs en une minute
// pour une même adresse IP et un même e-mail, l'API répond 429.
// Les compteurs sont gardés en mémoire : ils repartent de zéro au redémarrage.

const MAX_FAILURES = 5
const WINDOW_MS = 60 * 1000

// Clé "ip|email" → { count, resetAt }
const failures = new Map()

function keyOf(ctx, email) {
  return `${ctx.ip}|${email}`
}

function removeExpiredEntries() {
  const now = Date.now()
  for (const [key, entry] of failures) {
    if (entry.resetAt <= now) {
      failures.delete(key)
    }
  }
}

export function checkLoginAllowed(ctx, email) {
  removeExpiredEntries()
  const entry = failures.get(keyOf(ctx, email))

  if (entry && entry.count >= MAX_FAILURES) {
    const retryAfterSeconds = Math.ceil((entry.resetAt - Date.now()) / 1000)
    ctx.throw(429, 'Trop de tentatives de connexion, réessayez plus tard', {
      headers: { 'Retry-After': String(retryAfterSeconds) },
    })
  }
}

export function recordLoginFailure(ctx, email) {
  const key = keyOf(ctx, email)
  const entry = failures.get(key)

  if (entry) {
    entry.count += 1
  } else {
    failures.set(key, { count: 1, resetAt: Date.now() + WINDOW_MS })
  }
}

export function resetLoginFailures(ctx, email) {
  failures.delete(keyOf(ctx, email))
}
