const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../../models/adminModel");
const createAdmin = async (req, res, next) => {
  const { name, email, password, role } = req.body;

  try {
    const hashPassword = await bcrypt.hash(password, 10);
    const admin = await Admin.create({
      name,
      email,
      password: hashPassword,
      role: role,
    });
    const adminData = admin?.toObject();
    delete adminData?.password;
    res.status(201).json({ message: "Admin Account create", data: admin });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", data: error.message });
  }
};

// const loginAdmin = async (req, res, next) => {
//   const { name, password } = req.body;
//   const admin = await Admin.findOne({ name });
//   if (!admin) {
//     return (res.status(404), json({ message: "User Not Found" }));
//   }
//   const correctPassword = await bcrypt.compare(password, admin.password);
//   if (!correctPassword) {
//     return res.status(404).json({ message: "Password Invalid" });
//   }

//   const token = jwt.sign(
//     { adminid: admin._id, role: admin.role },
//     process.env.ACCESS_TOKEN_KEY,
//   );

//   return res.status(201).json({
//     message: "Admin login",
//     data: { adminid: admin._id, name: admin.name, token },
//   });
// };

// const updateProfile = async (req, res, next) => {
//   const userId = req.user._id;
//   const { image } = req.body; // base64 string
//   try {
//     const imageUpdate = await User.findByIdAndUpdate(userId, {
//       avatarUrl: image,
//     });

//     res.status(200).json({ message: "Profile updated", data: imageUpdate });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

const getUserById = async (req, res, next) => {
  const userId = req.params.id;

  try {
    const user = await Admin.findById(userId);

    return res.status(200).json({ message: "Get name Method", data: user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};
module.exports = { createAdmin, getUserById };
