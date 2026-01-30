const Leave = require('../models/Leave');

// View all leave requests
exports.viewAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().populate('employeeId', 'name email');
    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Approve a leave request
exports.approveLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    leave.status = 'Approved';
    await leave.save();

    res.status(200).json({ message: 'Leave approved successfully', leave });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Reject a leave request
exports.rejectLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    leave.status = 'Rejected';
    await leave.save();

    res.status(200).json({ message: 'Leave rejected successfully', leave });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};