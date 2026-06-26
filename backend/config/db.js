const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn("⚠️ Warning: MongoDB failed to connect. Running in local fallback mode (mock queries will be used if database is unreachable). Please update MONGO_URI in backend/.env with your valid MongoDB Atlas details!");
  }
};

module.exports = connectDB;
