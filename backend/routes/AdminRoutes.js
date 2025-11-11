const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const {
  adminGetComplaints,
  adminUpdateStatus,
  adminDeleteComplaint,
} = require('../controllers/AdminController');

router.get('/complaints', auth, adminOnly, adminGetComplaints);
router.put('/complaints/:id/status', auth, adminOnly, adminUpdateStatus);
router.delete('/complaints/:id', auth, adminOnly, adminDeleteComplaint);

module.exports = router;
