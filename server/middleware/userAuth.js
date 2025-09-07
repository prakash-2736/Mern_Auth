import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  const { token } = req.cookies;

  console.log("Token received:", token);
  console.log("JWT_SECRET:", process.env.JWT_SECRET);

  if (!token) {
    return res.json({ success: false, message: "No Token Provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded);
    if (decoded.id) {
      // Ensure req.body exists for all request types
      if (!req.body) {
        req.body = {};
      }
      req.body.userId = decoded.id;
      // Also set on req.user for better practice
      req.user = decoded;
    } else {
      return res.json({
        success: false,
        message: "Not Authorized Login Again",
      });
    }
    next();
  } catch (error) {
    console.log("Token verification error:", error.message);
    return res.json({ success: false, message: "Invalid Token" });
  }
};

export default userAuth;
