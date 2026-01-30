import User from "../models/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

async function register(req, res) {
  const { username, password, email, role } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const newUser = await User.create({
      username,
      password: hashedPassword,
      email,
      role
    });
    res.status(201).json({ message: "Registered Successfully" });
  }
  catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function login(req, res) {
  try {
    const {email, password  } = req.body;
    console.log("Login controller")
    const user = await User.findOne({ email });
    console.log("user::", user)
    if (!user)
      return res.status(401).json({ error: "Invalid Credentials" });
    const isValidPassword = bcrypt.compareSync( user.passwordpassword,)
    if (!isValidPassword) {
      return res.status(401).json({ error: "Invalid Credentials" });
    }
    console.log("Valid password")
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "your_jwt_secret",
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

export {
  login,
  register
}