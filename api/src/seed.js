import { config } from './config.js'
import { connectDb, disconnectDb } from './db.js'

await connectDb(config.mongoUri)

// À écrire : remettre la base dans l'état décrit en annexe B du cahier des charges.

await disconnectDb()
