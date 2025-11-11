const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization; //to access token

    //?. safe way to check if value exist before using it
    if (!authHeader?.startsWith('Bearer ')) {
      //Bearer->Keyword used before JWT token in headers
      return res
        .status(401)
        .json({ message: 'Unauthorized: No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;

    next(); //Proceeds to next middleware or route handler
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

const adminOnly = async (req, res, next) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};
module.exports = {auth,adminOnly};
