const express = require('express');
const fs = require('fs');
const router = express.Router();
const {
  addComplaints,
  fetchComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} = require('../controllers/ComplaintController');
const multer = require('multer');
const { auth } = require('../middleware/auth');

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads'), //decides the folder to save files in.
  filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname}`), // decides how the saved file will be named.
});
// File filter for images only
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        'Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.'
      ),
      false
    );
  }
};

const upload = multer({
  //creates the actual upload middleware that I’ll use in my routes.
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

router.post('/add', auth, upload.single('image'), addComplaints);
router.get('/fetch', fetchComplaints);
router.get('/fetch/:id', getComplaintById);
router.put('/update/:id', auth, upload.single('image'), updateComplaint);
router.delete('/delete/:id', auth, deleteComplaint);
module.exports = router;
