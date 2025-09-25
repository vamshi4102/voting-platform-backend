import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// token generation
const generateToken = (userId) => {
  const payload = userId;
  return jwt.sign(payload, process.env.JWT_SECRET);
};
// create account
export const createUserAccount = async (req, res) => {
  try {
    // check all fields
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 4) {
      return res.json({ success: false, message: "All fields are required" });
    }
    // if user exists in db or not
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.json({ success: false, message: "Account created already!" });
    }
    // insert account here
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    const token = generateToken(user?._id.toString());
    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// login
export const loginUserAccount = async (req, res) => {
  try {
    // check all fields
    const { email, password } = req.body;
    if (!email || !password || password.length < 4) {
      return res.json({ success: false, message: "All fields are required" });
    }
    // if user exists in db or not
    const userExists = await User.findOne({ email });
    if (!userExists) {
      return res.json({ success: false, message: "User not found" });
    }
    // insert account here
    const isMatched = await bcrypt.compare(password, userExists?.password);
    if (!isMatched) {
      return res
        .status(404)
        .json({ success: false, message: "Passwords are not matching" });
    }
    const token = generateToken(userExists?._id.toString());
    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// get user info based on token

export const getUserByToken = async (req, res) => {
  try {
    const { user } = req;
    res.json({ success: true, user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
