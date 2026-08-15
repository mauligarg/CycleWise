import mongoose from 'mongoose';

const LOCAL_MONGODB_URI = 'mongodb://127.0.0.1:27017/cyclewise';

const logConnectionAttempt = (label, uri) => {
  const safeUri = uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@');
  console.log(`[MongoDB] Trying ${label} connection: ${safeUri}`);
};

const connectWithFallback = async () => {
  const configuredUri = process.env.MONGODB_URI;

  if (configuredUri) {
    logConnectionAttempt('Atlas', configuredUri);

    try {
      const conn = await mongoose.connect(configuredUri, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 20000,
        retryWrites: true,
      });
      return conn;
    } catch (atlasError) {
      console.warn(`[MongoDB] Atlas connection failed: ${atlasError.message}`);
      console.warn('[MongoDB] Falling back to local development database if available.');
    }
  }

  logConnectionAttempt('local', LOCAL_MONGODB_URI);

  try {
    const conn = await mongoose.connect(LOCAL_MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 20000,
    });
    return conn;
  } catch (localError) {
    console.warn(`[MongoDB] Local database unavailable: ${localError.message}`);
    return null;
  }
};

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
      console.log(`[MongoDB] Connected successfully to ${mongoose.connection.host}/${mongoose.connection.name}`);
    });

    mongoose.connection.on('error', (err) => {
      console.error('[MongoDB] Connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('[MongoDB] Connection disconnected');
    });

    mongoose.set('bufferCommands', false);

    return await connectWithFallback();
  } catch (error) {
    console.error(`[MongoDB] Initial connection failed: ${error.message}`);
    return null;
  }
};

export default connectDB;
