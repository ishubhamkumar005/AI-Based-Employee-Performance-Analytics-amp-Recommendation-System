const Employee = require('../models/Employee');

const addEmployee = async (req, res) => {
    try {
        const { name, email, department, skills, performanceScore, experience } = req.body;
        
        // Basic Validation
        if (!name || !email || !department || !performanceScore || !experience) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const employeeExists = await Employee.findOne({ email });
        if (employeeExists) {
            return res.status(400).json({ message: 'Employee with this email already exists' });
        }

        const employee = await Employee.create({
            name, email, department, skills, performanceScore, experience
        });

        res.status(201).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({});
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const searchEmployees = async (req, res) => {
    try {
        const { department } = req.query;
        let query = {};
        if (department) {
            query.department = { $regex: new RegExp(department, 'i') };
        }
        const employees = await Employee.find(query);
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { addEmployee, getEmployees, searchEmployees };
