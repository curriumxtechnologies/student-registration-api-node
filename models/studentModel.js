const db = require("../database");

const StudentModel = {
  createStudent: (studentData, callback) => {
    const { name, email, course } = studentData;

    const sql = `
      INSERT INTO students (name, email, course)
      VALUES (?, ?, ?)
    `;

    db.run(sql, [name, email, course], function (error) {
      callback(error, {
        id: this?.lastID,
        name,
        email,
        course
      });
    });
  },

  getAllStudents: (callback) => {
    const sql = `
      SELECT * FROM students
      ORDER BY id DESC
    `;

    db.all(sql, [], callback);
  },

  getStudentById: (studentId, callback) => {
    const sql = `
      SELECT * FROM students
      WHERE id = ?
    `;

    db.get(sql, [studentId], callback);
  },

  getStudentByEmail: (email, callback) => {
    const sql = `
      SELECT * FROM students
      WHERE email = ?
    `;

    db.get(sql, [email], callback);
  },

  deleteStudent: (studentId, callback) => {
    const sql = `
      DELETE FROM students
      WHERE id = ?
    `;

    db.run(sql, [studentId], function (error) {
      callback(error, this.changes);
    });
  }
};

module.exports = StudentModel;