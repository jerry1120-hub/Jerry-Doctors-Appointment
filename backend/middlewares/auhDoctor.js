import jwt from "jsonwebtoken";

// doctor authentication middleware
const authDoctor = (req, res, next) => {
  try {
    // ✅ Match frontend header (dtoken)
    let token = req.headers.dtoken;

    // ✅ Also support Authorization: Bearer <token>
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

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Ensure req.body exists before attaching
    req.body = req.body || {};
    req.body.docId = decoded.id;

    next();
  } catch (error) {
    console.log("JWT Verification Failed:", error);
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authDoctor;
