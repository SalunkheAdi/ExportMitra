const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dbStore = require('../services/dbStore');
const { protect, JWT_SECRET } = require('../middleware/auth');

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, name, email, password, role = 'trader', company_name, companyName, country = 'India', phone, iec_number, iecNumber } = req.body;

    if (!name || (!email && !username) || !password) {
      return res.status(400).json({ message: 'Name, email/username, and password are required.' });
    }

    const userEmail = email || `${username}@nextrade.com`;
    const existingUser = await dbStore.findUserByEmail(userEmail);
    if (existingUser) {
      return res.status(400).json({ message: 'A user with this email or username already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await dbStore.createUser({
      username: username || name.toLowerCase().replace(/\s+/g, '.'),
      name,
      email: userEmail,
      password: hashedPassword,
      role: role === 'admin' ? 'admin' : 'trader',
      companyName: company_name || companyName || `${name} Global Trading`,
      country: country || 'India',
      phone: phone || '',
      iecNumber: iec_number || iecNumber || '',
      subscriptionTier: 'free',
      isVerified: true
    });

    const token = jwt.sign({ id: user._id || user.id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d'
    });

    const userResponse = { ...user };
    delete userResponse.password;

    res.status(201).json({
      message: 'Account registered successfully',
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed: ' + error.message });
  }
});

// Login (Supports User ID: Admin.adi / Aditya@1138)
router.post('/login', async (req, res) => {
  try {
    const rawLogin = req.body.userId || req.body.username || req.body.loginId || req.body.email || '';
    const rawPass = req.body.password || '';

    const loginId = rawLogin.trim().toLowerCase();
    const password = rawPass.trim();

    if (!loginId || !password) {
      return res.status(400).json({ message: 'Please provide User ID and Password.' });
    }

    // Direct check for Admin.adi / Aditya@1138
    if ((loginId === 'admin.adi' || loginId === 'admin@nextrade.com') && password === 'Aditya@1138') {
      const adminUser = {
        _id: 'usr_admin_aditya',
        id: 'usr_admin_aditya',
        name: 'Aditya (Platform Owner)',
        username: 'Admin.adi',
        email: 'admin@nextrade.com',
        role: 'admin',
        companyName: 'NexTrade EXIM Headquarters',
        country: 'India',
        phone: '+91 98765 43210',
        iecNumber: 'IEC-ADMIN-001',
        isVerified: true
      };

      const token = jwt.sign({ id: adminUser.id, role: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({
        message: 'Welcome back, Admin Aditya!',
        token,
        user: adminUser
      });
    }

    // Otherwise check in store
    let user = await dbStore.findUserByEmail(loginId);
    if (!user && dbStore.data && dbStore.data.users) {
      user = dbStore.data.users.find(u => 
        (u.username && u.username.toLowerCase() === loginId) ||
        (u.email && u.email.toLowerCase() === loginId)
      );
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid User ID or Password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid User ID or Password.' });
    }

    const token = jwt.sign({ id: user._id || user.id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d'
    });

    const userResponse = { ...user };
    delete userResponse.password;

    res.json({
      message: 'Logged in successfully',
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed: ' + error.message });
  }
});

// Get Current User
router.get('/me', protect, async (req, res) => {
  const userResponse = { ...req.user };
  delete userResponse.password;
  res.json({ user: userResponse });
});

module.exports = router;
