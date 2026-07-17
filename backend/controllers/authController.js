const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/signup
// @access  Public
const signupUser = async (req, res) => {
  const { name, email, password } = req.body;
  console.log(`[Backend Auth] Signup request received - Name: ${name}, Email: ${email}`);

  try {
    if (!name || !email || !password) {
      console.warn('[Backend Auth] Signup failed: Missing fields');
      return res.status(400).json({ message: 'Please add all fields' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.warn(`[Backend Auth] Signup failed: User already exists (${email})`);
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      console.log(`[Backend Auth] User registered successfully: ${email} (ID: ${user._id})`);
      // NOTE: Requirements specify: After signup, redirect to login page (no auto-login).
      // We return a status indicating success but do NOT return a JWT.
      res.status(211).json({
        message: 'Signup successful. Please login with your credentials.',
        userId: user._id,
      });
    } else {
      console.warn('[Backend Auth] Signup failed: Invalid user data');
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('[Backend Auth] Error in signup:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  console.log(`[Backend Auth] Login request received for: ${email}`);

  try {
    if (!email || !password) {
      console.warn('[Backend Auth] Login failed: Missing email or password');
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      console.log(`[Backend Auth] Login successful for: ${email}`);
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      console.warn(`[Backend Auth] Login failed: Invalid credentials for: ${email}`);
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('[Backend Auth] Error in login:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  signupUser,
  loginUser,
};
