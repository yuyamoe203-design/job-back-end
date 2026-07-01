const User = require("../../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../../models/adminModel");
const createUser = async (req, res, next) => {
  const { name, email, password, role } = req.body;

  try {
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role,
    });
    const userData = user?.toObject();
    delete userData?.password;
    res.status(201).json({ message: "User create", data: user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", data: error.message });
  }
};

const loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  let account;
  if (email === "admin@gmail.com") {
    account = await Admin.findOne({ email });
  } else {
    account = await User.findOne({ email });
  }

  if (!account) {
    return (res.status(404), json({ message: "User Not Found" }));
  }
  const correctPassword = await bcrypt.compare(password, account.password);
  if (!correctPassword) {
    return res.status(404).json({ message: "Password Invalid" });
  }

  const token = jwt.sign(
    { userid: account._id, email: email },
    process.env.ACCESS_TOKEN_KEY,
  );
  // console.log("token", token);
  return res.status(201).json({
    message: "User login",
    data: {
      userid: account._id,
      email: account.email,
      role: account.role,
      name: account.name,
      token,
    },
  });
};

const getUserById = async (req, res, next) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);

    return res.status(200).json({ message: "Get name Method", data: user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};
const getAllUser = async (req, res, next) => {
  try {
    const user = await User.find();

    return res.status(200).json({ message: "Get name Method", data: user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};

const deleteUser = async (req, res, next) => {
  const userId = req.params.id;
  try {
    const user = await User.findByIdAndDelete(userId);

    return res.status(200).json({ message: " user delete", data: user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};

const updateUserStatusById = async (req, res, next) => {
  const userId = req.params.id;
  const newData = req.body;
  try {
    const user = await User.findByIdAndUpdate(userId, newData, { new: true });
    return res.status(201).json({ message: "User Status Update", data: user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};
module.exports = {
  createUser,
  loginUser,
  getUserById,
  getAllUser,
  deleteUser,
  updateUserStatusById,
};
