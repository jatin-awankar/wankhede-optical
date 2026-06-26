const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  // Get token from header
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided, authorization denied" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const secret = process.env.JWT_SECRET || "wankhede_optical_jwt_secret_key_2026_premium";
    const decoded = jwt.verify(token, secret);
    
    // Attach admin info to request
    req.admin = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid, authorization denied" });
  }
};

module.exports = authMiddleware;
