const express = require("express");
const router = express.Router();

const adminController = require("../../controllers/admin/adminController.js");
const multer = require("multer");
const fs = require("fs");
const { verifyAdminToken } = require("../../middlewares/postMiddleware.js");

router.post("/register", adminController.createAdmin);

router.get("/:id", adminController.getUserById);
// router.post("/login", adminController.loginAdmin);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const name = req.user.name;
    const dir = `public/${name}`;

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/update",
  verifyAdminToken,
  upload.single("picture-pic"),
  async (req, res) => {
    const path = `${req.user.name}/${req.file.filename}`;

    req.user.profilepath = path;
    await req.user.save();

    res.json({
      message: "Profile updated successfully",
      image: path,
    });
  },
);

router.get("/profile", verifyAdminToken, async (req, res, next) => {
  res.json({ user: req.user });
});

module.exports = router;
