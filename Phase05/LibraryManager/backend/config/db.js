const dns = require("dns");
const mongoose = require("mongoose");

// Fix for Windows/Node.js defaulting DNS to 127.0.0.1 (breaks mongodb+srv SRV lookup)
if (dns.getServers().every((ip) => ip === "127.0.0.1" || ip === "::1")) {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const getMongoUri = () => {
  const env = (process.env.ENV || "development").toLowerCase();

  if (env === "development") {
    return process.env.MONGO_URI_DEVELOPMENT || process.env.MONGO_URI;
  }
  if (env === "production") {
    return process.env.MONGO_URI_PRODUCTION || process.env.MONGO_URI;
  }
  return process.env.MONGO_URI;
};

const connectDB = async () => {
  try {
    const env = (process.env.ENV || "development").toLowerCase();
    const mongoUri = getMongoUri();
    if (!mongoUri) {
      throw new Error(`MongoDB URI is not set for ENV="${env}"`);
    }
    await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected (${env}: ${mongoose.connection.name})`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
