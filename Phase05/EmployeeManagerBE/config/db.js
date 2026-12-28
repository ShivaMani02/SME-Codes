const dns = require("dns");
const mongoose = require("mongoose");

// Fix for Windows/Node.js defaulting DNS to 127.0.0.1 (breaks mongodb+srv SRV lookup)
if (dns.getServers().every((ip) => ip === "127.0.0.1" || ip === "::1")) {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
