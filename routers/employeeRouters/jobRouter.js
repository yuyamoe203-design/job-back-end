const express = require("express");
const router = express.Router();

const postJobController = require("../../controllers/employee/postJobController");
router.post("/", postJobController.createJob);
router.get("/user/:id", postJobController.getJob);
router.get("/", postJobController.getAllJob);
router.get("/job/:id", postJobController.getJobByJobId);
router.delete("/:id", postJobController.deleteJob);
router.put("/status/:id", postJobController.updateStatusById);
router.put("/job/:id", postJobController.updateJobById);
module.exports = router;
