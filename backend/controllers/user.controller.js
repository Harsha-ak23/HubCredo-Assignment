import User from "../model/user.model.js";

export const getUserController = async (req, res) => {
  try {
    const userId = req.user.id;
    const userDetails = await User.findById(userId).select({ password: 0 });
    if (!userDetails) {
      return res
        .status(404)
        .json({ success: false, message: "User Not Found" });
    }
    res.status(200).json({
      success: true,
      success: "User Details found successfully",
      user: userDetails,
    });
  } catch (error) {
    console.log("Server Error in Get User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const updateUserController = async (req, res) => {
  try {
    const userId = req.user.id;
    const newUserDetails = req.body;
    const updatedUser = await User.findByIdAndUpdate(userId, newUserDetails, {
      new: true,
      runValidators: true,
    }).select({ password: 0 });
    res.status(201).json({
      success: true,
      message: "User Details updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log("Server error in Get User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
