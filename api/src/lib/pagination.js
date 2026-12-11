import Joi from 'joi'

// Paramètres communs à toutes les listes : page à partir de 1, limit de 1 à 20 (20 par défaut).
export const paginationKeys = {
  page: Joi.number().integer().min(1).max(100_000).default(1),
  limit: Joi.number().integer().min(1).max(20).default(20),
}

// Exécute une requête paginée : les éléments de la page et le total, avec le même filtre.
// `sort` doit être explicite (et se terminer par un critère unique) pour que l'ordre des pages soit stable.
export async function paginate(Model, { filter, sort, page, limit, collation }) {
  let query = Model.find(filter)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit)
  let countQuery = Model.countDocuments(filter)

  if (collation) {
    query = query.collation(collation)
    countQuery = countQuery.collation(collation)
  }

  const [items, total] = await Promise.all([query, countQuery])
  return {
    items,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  }
}
