import jwt from "jsonwebtoken";

const authUser = (req, res, next) => {
  try {
    let token = req.headers.token;

    // Also support Authorization: Bearer <token>
    if (!token && req.headers.authorization) {
      const parts = req.headers.authorization.split(" ");
      if (parts[0] === "Bearer") token = parts[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Please login again.",
      });
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Ensure req.body is at least an empty object
    req.body = req.body || {};
    req.body.userId = token_decode.id;

    next();
  } catch (error) {
    console.log("JWT Verification Failed:", error);
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default authUser;
