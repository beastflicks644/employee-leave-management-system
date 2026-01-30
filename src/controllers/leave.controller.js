
const Leave = require('../models/leave.model.js');

exports.applyForLeave = async (req, res) => {
    try {
        const { leaveType, startDate, endDate, reason } = req.body;

        if (!leaveType || !startDate || !endDate || !reason) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const newLeave = new Leave({
            employeeId: req.user.id, 
            leaveType,
            startDate,
            endDate,
            reason
        });

        await newLeave.save();

        res.status(201).json({
            message: 'Leave application submitted successfully',
            leave: newLeave
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};