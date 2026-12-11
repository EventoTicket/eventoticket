import mongoose from 'mongoose'

export const ROLES = ['user', 'organizer']

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    // Enregistrée en minuscules : l'unicité ne tient pas compte des majuscules.
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, enum: ROLES },
    organizationName: { type: String },
  },
  { timestamps: true },
)

export const User = mongoose.model('User', userSchema)

// Ce que l'API renvoie d'un utilisateur : jamais le haché du mot de passe.
export function formatUser(user) {
  const result = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
  }
  if (user.role === 'organizer') {
    result.organizationName = user.organizationName
  }
  return result
}
