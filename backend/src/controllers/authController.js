const User = require("../schemas/User");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library")

// initialize google auth client with our client id from env
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// helper function to generate a JWT token for a specific user ID
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
}

// Controller to handle new user registration
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // check if user already exists in db
    const userExists = await User.findOne({ email: email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists."
      });
    }

    // create new user, the schema pre-save hook automatically hashes the password
    const user = await User.create({ name, email, password, provider: "local" });

    // generate a JWT token for newly created user
    const token = generateToken(user?._id);

    // send a 201 created response with token and user details excluding password
    return res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        provider: user.provider
      }
    });
  }
  catch (error) {
    // pass the error to the global error handler middleware in app.js
    next(error);
  }
};

// Controller to handle existing user login
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // find user by email in db
    const user = await User.findOne({ email });

    // verify if user exists, is a local provider and password is correct
    if (user && user.provider === "local" && (await user.matchPassword(password))) {
      const token = generateToken(user?._id);

      // send 200 response with token and user details
      return res.status(200).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          provider: user.provider
        }
      });
    }
    else {
      // if user not found or password is incorrect, return 401
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }
  }
  catch (error) {
    next(error);
  }
};

// Controller to handle Google OAuth login/signup
const googleAuth = async (req, res, next) => {
  try {
    const { credential } = req.body;

    // verify google token
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    // extract user details from verified payload
    const payload = ticket.getPayload();
    const { email, name } = payload;

    // check if user already exists in db
    let user = await User.findOne({ email });

    // if user doesn't exist, create a new google user
    if (!user) {
      user = await User.create({
        name,
        email,
        provider: "google"
      });
    };

    // generate token for the user
    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        provider: user.provider
      }
    });
  }
  catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  generateToken,
  googleAuth
}