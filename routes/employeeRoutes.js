const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

// @desc    Get all employees (with search, filter, and sort options)
// @route   GET /api/employees
router.get('/', async (req, res) => {
  try {
    const { search, department, status, sortBy } = req.query;
    
    // Create query object
    let query = {};
    
    // Search by Name, Email, or Role (case-insensitive)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by Department
    if (department && department !== 'All') {
      query.department = department;
    }
    
    // Filter by Status
    if (status && status !== 'All') {
      query.status = status;
    }
    
    // Build search request
    let queryPromise = Employee.find(query);
    
    // Sorting
    if (sortBy) {
      if (sortBy === 'name-asc') queryPromise = queryPromise.sort({ name: 1 });
      else if (sortBy === 'name-desc') queryPromise = queryPromise.sort({ name: -1 });
      else if (sortBy === 'salary-desc') queryPromise = queryPromise.sort({ salary: -1 });
      else if (sortBy === 'salary-asc') queryPromise = queryPromise.sort({ salary: 1 });
      else if (sortBy === 'newest') queryPromise = queryPromise.sort({ joinDate: -1 });
      else if (sortBy === 'oldest') queryPromise = queryPromise.sort({ joinDate: 1 });
    } else {
      // Default: sort by newest joinDate
      queryPromise = queryPromise.sort({ joinDate: -1 });
    }
    
    const employees = await queryPromise;
    res.status(200).json({ success: true, count: employees.length, data: employees });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error: ' + error.message });
  }
});

// @desc    Get single employee
// @route   GET /api/employees/:id
router.get('/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, error: 'Employee not found' });
    }
    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error: ' + error.message });
  }
});

// @desc    Create new employee
// @route   POST /api/employees
router.post('/', async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json({ success: true, data: employee });
  } catch (error) {
    // Handle unique email index error
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'Email address is already in use' });
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, error: messages.join(', ') });
    }
    
    res.status(500).json({ success: false, error: 'Server Error: ' + error.message });
  }
});

// @desc    Update employee
// @route   PUT /api/employees/:id
router.put('/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!employee) {
      return res.status(404).json({ success: false, error: 'Employee not found' });
    }
    
    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'Email address is already in use' });
    }
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, error: messages.join(', ') });
    }
    
    res.status(500).json({ success: false, error: 'Server Error: ' + error.message });
  }
});

// @desc    Delete employee
// @route   DELETE /api/employees/:id
router.delete('/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, error: 'Employee not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error: ' + error.message });
  }
});

module.exports = router;
