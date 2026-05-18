const express = require('express');
const { addEmployee, getEmployees, searchEmployees } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

// Specific routes first
router.get('/search', protect, searchEmployees);
router.route('/').get(protect, getEmployees).post(protect, addEmployee);

module.exports = router;
