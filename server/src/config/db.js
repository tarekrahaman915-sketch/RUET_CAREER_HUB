import mongoose from 'mongoose'
import dns from 'node:dns'

try {
  dns.setServers(['8.8.8.8', '1.1.1.1'])
} catch (_) {}

export async function connectDB() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not set — copy .env.example to .env and fill it in.')
  }
  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
  console.log('MongoDB connected:', mongoose.connection.name)
}
