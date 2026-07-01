const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const { verifyToken } = require("../../middlewares/postMiddleware");
const {
  updateProfile,
} = require("../../controllers/employee/profileController");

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
  verifyToken,
  upload.fields([
    { name: "employeeImage", maxCount: 1 },
    { name: "companyImage", maxCount: 1 },
  ]),
  async (req, res) => {
    // Employee image
    if (req.files.employeeImage) {
      const employeePath = `${req.user.name}/${req.files.employeeImage[0].filename}`;

      req.user.profilepath = employeePath;
    }

    // Company image
    if (req.files.companyImage) {
      const companyPath = `${req.user.name}/${req.files.companyImage[0].filename}`;

      req.user.companylogo = companyPath;
    }

    await req.user.save();

    res.json({
      message: "Profile updated successfully",

      employeeImage: req.user.profilepath,

      companyImage: req.user.companylogo,
    });
  },
);

router.get("/image", verifyToken, async (req, res, next) => {
  res.json({ user: req.user });
});
//router.post("/update", verifyToken, updateProfile);

module.exports = router;
