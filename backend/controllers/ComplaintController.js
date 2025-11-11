const Complaint = require('../models/Complaints');
const validateComplaint = require('../utils/validateComplaint');
const fs = require('fs');
const path = require('path');

//Create/Add Complaint
const addComplaints = async (req, res) => {
  try {
    //Extract complaint fields from the request body
    const { title, description, location, category } = req.body;

    const errors = validateComplaint({
      title,
      description,
      location,
      category,
    });

    // If there are validation errors, return them
    if (errors.length > 0) {
      return res.json({
        success: false,
        message: 'Validation failed',
        errors: errors,
      });
    }

    //  If image is uploaded via Multer, get filename; otherwise null
    // req.file is available because of the Multer middleware
    const image = req.file ? req.file.filename : null;

    //Create a new Complaint instance
    const newComplaint = new Complaint({
      title: title.trim(),
      description: description.trim(),
      location: location.trim(),
      category: category.trim(),
      image,
      user: req.user._id, // from auth middleware
    });
    //Save the complaint to MongoDB
    await newComplaint.save();
    res.status(200).json({
      success: true,
      message: 'Complaint submitted',
      complaint: newComplaint,
    });
  } catch (err) {
    res.json({
      message: 'Error submitting complaint',
      error: err.message,
    });
  }
};

//To Read/Fetch all complaints
const fetchComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate('user', 'name');
    res.json(complaints);
  } catch (err) {
    res.json({
      message: 'Error fetching complaints',
      message: 'Error in fetching',
      error: err.message,
    });
  }
};

//To Read/Fetch specific complaint by its id for updating
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate(
      'user',
      'name'
    );
    if (!complaint) return res.json({ success: false, message: 'Not found' });

    res.json(complaint);
  } catch (err) {
    res.json({
      success: false,
      message: 'Error in fetching',
      error: err.message,
    });
  }
};

//To update the complaint
const updateComplaint = async (req, res) => {
  try {
    const { title, description, location, category } = req.body;
    const errors = validateComplaint({
      title,
      description,
      location,
      category,
    });
    if (errors.length > 0) {
      return res.json({
        success: false,
        message: 'Validation failed',
        errors: errors,
      });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.json({ success: false, message: 'Not found' });
    }

    //Owner check of that complaint
    if (String(complaint.user) !== String(req.user._id)) {
      return res.json({ success: false, message: 'Unauthorized' });
    }

    // Only pending complaints can be edited
    if (complaint.status !== 'Pending') {
      return res.json({
        success: false,
        message: 'Only pending complaints can be edited',
      });
    }

    //Image handling
    let newImage = complaint.image; //Keep old img if user didn't upload a new one
    if (req.file) newImage = req.file.filename; //if user uploads a new img

    //Update fields
    complaint.title = title.trim();
    complaint.description = description.trim();
    complaint.location = location.trim();
    complaint.category = category.trim();
    complaint.image = newImage;

    await complaint.save();

    res.json({
      success: true,
      message: 'Complaint updated',
      complaint,
    });
  } catch (err) {
    res.json({
      success: false,
      message: 'Error in updating',
      error: err.message,
    });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.json({
        success: false,
        message: 'Complaint not found',
      });
    }

    //Owner check of that complaint
    if (String(complaint.user) !== String(req.user._id)) {
      return res.json({ success: false, message: 'Unauthorized' });
    }

    //Only Pending complaint should be deleted
    if (complaint.status !== 'Pending') {
      return res.status(403).json({
        success: false,
        message: 'Only pending complaints can be deleted',
      });
    }

    //Delete image
    if (complaint.image) {
      const imgPath = path.join(__dirname, '..', 'uploads', complaint.image);
      if (fs.existsSync(imgPath)) {
        fs.unlink(imgPath, (err) => {
          if (err) console.log('Failed to delete file:', err);
        });
      }
    }

    await Complaint.deleteOne({ _id: req.params.id });

    res.json({
      success: true,
      message: 'Complaint deleted successfully',
      deletedId: req.params.id,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error deleting complaint',
      error: err.message,
    });
  }
};
module.exports = {
  addComplaints,
  fetchComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
