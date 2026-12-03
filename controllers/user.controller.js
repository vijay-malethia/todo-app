const { getUsers } = require("../services/user.service");

// Get Profile
const getProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Profile feched successfully",
      data: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        createdAt: req.user.createdAt,
      },
    });
  } catch (error) {
    console.error("Profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get Users
const users = async (req, res) => {
  try {
    const allUsers = await getUsers();
    return res
      .status(200)
      .json({ success: true, message: "Fetched Sccessfully", data: allUsers });
  } catch (error) {
    console.error("User get error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  getProfile,
  users,
};
