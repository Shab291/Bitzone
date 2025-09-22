import jwt from "jsonwebtoken";

//Controller function for user admin login
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASS
    ) {
      const token = jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      res.json({ success: true, token, admin: { email } });
    } else {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials.",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server Error. Please try again later.",
    });
  }
};

export default adminLogin;
