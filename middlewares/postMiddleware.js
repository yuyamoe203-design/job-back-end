const Admin = require("../models/adminModel");
const User = require("../models/userModel");

const jwt = require("jsonwebtoken");
const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers?.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorize" });
    }
    // console.log("token", token);
    const decode = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
    // console.log("decode", decode);
    const user = await User.findById(decode?.userid);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid Token" });
    }
    return res.status(500).json({ message: "Internal server 1error" });
  }
};

const verifyAdminToken = async (req, res, next) => {
  try {
    const token = req.headers?.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorize" });
    }
    // console.log("token", token);
    const decode = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
    // console.log("decode", decode);
    const user = await Admin.findById(decode?.userid);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid Token" });
    }
    return res.status(500).json({ message: "Internal server 1error" });
  }
};
module.exports = { verifyToken, verifyAdminToken };
