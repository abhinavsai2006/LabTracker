import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bugtracker';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`⚠️ MongoDB Connection Error: ${error.message}`);
    console.log(`ℹ️ To use a local database: Ensure MongoDB is installed and running (net start MongoDB or mongod).`);
    console.log(`ℹ️ Or update server/.env with your MongoDB Atlas connection string: MONGO_URI=mongodb+srv://...`);
  }
};
