// Valide une partie de la requête avec un schéma Joi : 'body', 'query' ou 'params'.
// Toutes les erreurs sont renvoyées d'un coup, et les valeurs validées
// (converties en nombre, mises en minuscules…) remplacent les valeurs reçues :
// - body   → ctx.request.body
// - params → ctx.params
// - query  → ctx.state.query (ctx.query ne peut contenir que des chaînes)
export const validate = (part, schema) => async (ctx, next) => {
  const input = part === 'body' ? ctx.request.body : ctx[part]
  const { error, value } = schema.validate(input ?? {}, { abortEarly: false })

  if (error) {
    const errors = error.details.map((detail) => ({
      field: detail.path.join('.'),
      message: detail.message,
    }))
    ctx.throw(400, 'Données invalides', { errors })
  }

  if (part === 'body') {
    ctx.request.body = value
  } else if (part === 'params') {
    ctx.params = value
  } else {
    ctx.state.query = value
  }
  await next()
}
