const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("connecting to Mongodb");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("connected to Mongodb");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;
