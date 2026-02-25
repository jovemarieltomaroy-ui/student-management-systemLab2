const express = require('express');
const router = express.Router();
const {
    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// Middleware
const validateStudent = (req, res, next) => {
    const { name, email, course, studentID, yearLevel } = req.body;

    if (!name || !email || !course || !studentID || !yearLevel) {
        return res.status(400).json({ message: 'All fields (name, email, course, studentID, yearLevel) are required' });
    }
    const properName = name
        .trim()
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    req.body.name = properName;
    req.body.email = email.toLowerCase().trim();
    req.body.course = course.trim();
    req.body.studentID = studentID.toString().trim();
    req.body.yearLevel = yearLevel.toString().trim();
    next();
};

router.route('/')
    .get(getStudents)
    .post(validateStudent, createStudent);

router.route('/:id')
    .get(getStudent)
   
    .put(validateStudent, updateStudent)
    .delete(deleteStudent);

module.exports = router;