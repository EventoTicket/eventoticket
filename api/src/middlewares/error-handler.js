import { STATUS_CODES } from 'node:http'

// Transforme toute erreur en réponse Problem Details (RFC 9457).
// Placé en premier dans app.js, il voit les erreurs de tous les autres middlewares.
export async function errorHandler(ctx, next) {
  try {
    await next()

    // Route inconnue (404) ou méthode non prévue (405, 501) : aucune exception
    // n'est levée, la réponse est simplement vide.
    if (ctx.status >= 400 && ctx.body == null) {
      ctx.throw(ctx.status)
    }
  } catch (error) {
    const status = error.status ?? 500

    // Une erreur 500 est un bug : on la journalise, le client n'en voit aucun détail.
    // Les autres montrent leur message s'il est destiné au client (ctx.throw),
    // sinon le libellé standard du statut (ex. JSON mal formé : « Bad Request »).
    let title
    if (status === 500) {
      console.error(error)
      title = 'Erreur interne du serveur'
    } else if (error.expose) {
      title = error.message
    } else {
      title = STATUS_CODES[status]
    }

    if (error.headers) {
      ctx.set(error.headers)
    }
    if (status === 401 && !ctx.response.get('WWW-Authenticate')) {
      ctx.set('WWW-Authenticate', 'Bearer')
    }

    const problem = {
      type: 'about:blank',
      title,
      status,
      instance: ctx.path,
    }
    if (error.expose && error.errors) {
      problem.errors = error.errors
    }

    ctx.status = status
    ctx.body = problem
    ctx.type = 'application/problem+json'
  }
}
