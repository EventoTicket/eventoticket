// Règles de saisie des formulaires (le serveur reste seul juge)
export const required = (value) => (value !== null && value !== undefined && value !== '') || 'Champ obligatoire'

export const length = (min, max) => (value) =>
  (String(value ?? '').length >= min && String(value ?? '').length <= max) ||
  `De ${min} à ${max} caractères`

export const maxLength = (max) => (value) =>
  String(value ?? '').length <= max || `${max} caractères au plus`

export const between = (min, max) => (value) =>
  (Number(value) >= min && Number(value) <= max) || `Entre ${min} et ${max}`

export const email = (value) => /^\S+@\S+\.\S+$/.test(value ?? '') || 'Adresse e-mail invalide'

export const postalCode = (value) => /^\d{5}$/.test(value ?? '') || '5 chiffres'

export const cvc = (value) => /^\d{3}$/.test(value ?? '') || '3 chiffres'
