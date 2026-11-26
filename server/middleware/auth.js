const jwt = require('jsonwebtoken');
const dbStore = require('../services/dbStore');

const JWT_SECRET = process.env.JWT_SECRET || 'exim_super_secret_jwt_key_2026_natural_trade_secure';

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Authentication required. Please log in.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await dbStore.findUserById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User belonging to this token no longer exists.' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired session token.' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({ message: 'Access denied: Admin privileges required.' });
  }
};

// Optional auth: checks if user is logged in (to identify admin vs trader) without rejecting unauthenticated
const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = await dbStore.findUserById(decoded.id);
      if (user) req.user = user;
    } catch (e) {
      // ignore
    }
  }
  next();
};

module.exports = { protect, adminOnly, optionalAuth, JWT_SECRET };
