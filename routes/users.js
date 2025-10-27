const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Make sure the path is correct
const bcrypt = require('bcryptjs');

// Example register route
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Please enter all fields' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: 'User registered successfully', user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
  // proceed to hash password and save
});
// Test route
router.get('/',(req, res) => {
  res.send('User route is working');
});

module.exports = router;
