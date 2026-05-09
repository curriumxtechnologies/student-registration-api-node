const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");

router.post("/register", studentController.registerStudent);

router.get("/", studentController.getStudents);

router.get("/:studentId", studentController.getStudent);

router.delete("/:studentId", studentController.deleteStudent);

module.exports = router;