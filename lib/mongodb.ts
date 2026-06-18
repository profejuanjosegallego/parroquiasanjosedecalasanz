import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Falta la variable de entorno MONGODB_URI. Defínela en .env.local"
  );
}

/**
 * Cacheamos la conexión entre recargas en desarrollo (HMR) para no abrir
 * múltiples conexiones a MongoDB Atlas.
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global._mongoose ?? { conn: null, promise: null };
global._mongoose = cached;

export async function connectDB(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI!, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 15000,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Si la conexión falla (red / Atlas), NO dejamos la promesa rechazada
    // en caché: la limpiamos para reintentar en la siguiente petición.
    cached.promise = null;
    throw err;
  }
  return cached.conn;
}
