import mongoose from 'mongoose';

// Disable command buffering so queries fail immediately or switch to in-memory fallback
mongoose.set('bufferCommands', false);

export const isDbConnected = () => {
  return mongoose.connection.readyState === 1;
};

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bugtracker';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.log(`ℹ️ Local MongoDB not detected on 127.0.0.1:27017 (${error.message}).`);
    console.log(`⚡ Activated high-performance In-Memory Fallback Store.`);
    console.log(`💡 Note: You can test the full app immediately! To persist data, start MongoDB or set MONGO_URI in server/.env.`);
    return false;
  }
};
