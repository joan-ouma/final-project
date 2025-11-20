const mongoose = require("mongoose");
const config = require("./index");

mongoose.set("strictQuery", true);

const connectDatabase = async () => {
  if (mongoose.connection.readyState >= 1) return mongoose.connection;

  try {
    await mongoose.connect(config.mongoUri, {
      autoIndex: true
    });
    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection error", error);
    throw error;
  }
};

module.exports = connectDatabase;
