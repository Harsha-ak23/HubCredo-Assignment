import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import axios from "axios";

export const createUserController = async (req, res) => {
  try {
    const { username, email, phone, address, password, avatar } = req.body;
    if (!username || !email || !phone || !address || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all required Field" });
    }
    const existingEmail = await User.findOne({ email: email });
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already registed, Please Login",
      });
    }
    if (password.length <= 5) {
      return res.status(400).json({
        success: false,
        message: "Password Length must be greater than 5",
      });
    }
    const hashPass = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      email,
      phone,
      address,
      avatar,
      password: hashPass,
    });
    await newUser.save();
    const webHookData = { username: newUser.username, email: newUser.email };
    axios
      .post(process.env.N8N_WEBHOOK, webHookData)
      .then(() => console.log("n8n workflow triggered successfully"))
      .catch((error) =>
        console.error("Error triggering n8n webhook: ", error.message)
      );
    res
      .status(201)
      .json({ success: true, message: "New User Created Successfully" });
  } catch (error) {
    console.log("Server Error in Sign Up API : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Server Error in Sign Up API", error });
  }
};

export const loginUserController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password should not be empty",
      });
    }
    const existingUser = await User.findOne({ email: email });
    if (!existingUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const isPasswordMatch = bcrypt.compare(password, existingUser.password);
    if (!isPasswordMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Email or Password Invalid" });
    }
    const token = jwt.sign({ id: existingUser._id }, process.env.SECRET, {
      expiresIn: "3d",
    });

    res.status(200).json({
      success: true,
      message: "User Login Successfully",
      token,
      user: existingUser,
    });
  } catch (error) {
    console.log("Server Error in Login API : ", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error in Login API",
      error,
    });
  }
};
