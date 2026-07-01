const express = require("express");
const router = express.Router();

const userController = require("../../controllers/employee/userController.js");
const profileController = require("../../controllers/employee/profileController.js");
router.post("/register", userController.createUser);
router.post("/login", userController.loginUser);
router.get("/:id", userController.getUserById);
router.get("/", userController.getAllUser);
router.delete("/:id", userController.deleteUser);
router.put("/:id", userController.updateUserStatusById);
// router.post("/profile", profileController.updateProfile);
module.exports = router;
