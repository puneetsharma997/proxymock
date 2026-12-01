const jwt = require("jsonwebtoken");
const User = require("../schemas/User");

// Middleware to protect routes by verifying JWT tokens
const protect = async (req, res, next) => {
  let token;

  // extract token from authorization headers if it starts with bearer
  if (req?.headers?.authorization && req?.headers?.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  // return 401 if token not found in request
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized User."
    });
  }

  try {
    // verify the token using secret key and decode the payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // fetch user data from db
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "User does not exist."
      });
    }

    next();
  }
  catch (error) {
    // handle invalid token format or tampered signature
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid auth token."
      });
    }

    // handle expired token
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Auth Token has expired."
      });
    }

    // fallback for unexpected server errors
    return res.status(500).json({
      success: false,
      message: "Server error during authentication."
    });
  }
};

module.exports = { protect };