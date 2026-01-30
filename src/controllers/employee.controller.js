import User from "../models/user.model.js";


async function getLeaveBalance(req, res) {
  try {

    const userId = req.user.id;

    const employee = await User.findById(userId);
    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json({
      message: "Leave balance fetched successfully",
      leaveBalance: employee.leaveBalance
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

export { getLeaveBalance };