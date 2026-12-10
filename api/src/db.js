import mongoose from 'mongoose'

export async function connectDb(uri) {
  await mongoose.connect(uri)
  console.log('MongoDB connecté')
}

export async function disconnectDb() {
  await mongoose.disconnect()
}

export const isDbConnected = () => mongoose.connection.readyState === 1
