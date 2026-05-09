const StudentModel = require("../models/studentModel");

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

exports.registerStudent = (req, res) => {
  const { name, email, course } = req.body;

  if (!name || name.trim() === "") {
    return res.status(422).json({
      message: "Name is required."
    });
  }

  if (!email || !isValidEmail(email)) {
    return res.status(422).json({
      message: "A valid email is required."
    });
  }

  if (!course || course.trim() === "") {
    return res.status(422).json({
      message: "Course is required."
    });
  }

  const studentData = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    course: course.trim()
  };

  StudentModel.getStudentByEmail(studentData.email, (error, existingStudent) => {
    if (error) {
      return res.status(500).json({
        message: "Error checking student email."
      });
    }

    if (existingStudent) {
      return res.status(400).json({
        message: "A student with this email already exists."
      });
    }

    StudentModel.createStudent(studentData, (error, savedStudent) => {
      if (error) {
        return res.status(500).json({
          message: "Error registering student."
        });
      }

      return res.status(201).json({
        message: "Student registered successfully.",
        student: savedStudent
      });
    });
  });
};

exports.getStudents = (req, res) => {
  StudentModel.getAllStudents((error, students) => {
    if (error) {
      return res.status(500).json({
        message: "Error fetching students."
      });
    }

    return res.status(200).json(students);
  });
};

exports.getStudent = (req, res) => {
  const { studentId } = req.params;

  StudentModel.getStudentById(studentId, (error, student) => {
    if (error) {
      return res.status(500).json({
        message: "Error fetching student."
      });
    }

    if (!student) {
      return res.status(404).json({
        message: "Student not found."
      });
    }

    return res.status(200).json(student);
  });
};

exports.deleteStudent = (req, res) => {
  const { studentId } = req.params;

  StudentModel.deleteStudent(studentId, (error, changes) => {
    if (error) {
      return res.status(500).json({
        message: "Error deleting student."
      });
    }

    if (changes === 0) {
      return res.status(404).json({
        message: "Student not found."
      });
    }

    return res.status(200).json({
      message: "Student deleted successfully."
    });
  });
};