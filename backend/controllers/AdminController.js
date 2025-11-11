const Complaint = require('../models/Complaints');
const fs = require('fs');
const path = require('path');

//get all complaints for admin dashboard
const adminGetComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate('user', 'name email');

    return res.json({
      success: true,
      complaints,
    });
  } catch (err) {
    res.json({
      success: false,
      message: 'Error fetching complaints',
      error: err.message,
    });
  }
};

//Update the status of complaints
const adminUpdateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;
    const validStatus = ['Pending', 'In Progress', 'Resolved'];
    if (!validStatus.includes(status)) {
      return res.json({
        success: false,
        message: 'Invalid status',
      });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.json({
        success: false,
        message: 'Complaint not found',
      });
    }

    //if already the status is resolved
    if (complaint.status === 'Resolved') {
      return res.json({
        success: false,
        message: 'Complaint already resolved — status cannot be changed',
      });
    }

    complaint.status = status;
    await complaint.save();

    res.json({
      success: true,
      message: 'Status updated',
      complaint,
    });
  } catch (err) {
    res.json({
      success: false,
      message: 'Error updating status',
      error: err.message,
    });
  }
};

//Delete the complaint
const adminDeleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.json({
        success: false,
        message: 'Complaint not found',
      });
    }

    // Only Pending complaints can be deleted
    if (complaint.status !== 'Pending') {
      return res.status(403).json({
        success: false,
        message: 'Only pending complaints can be deleted by admin',
      });
    }

    // Delete image
    if (complaint.image) {
      const imgPath = path.join(__dirname, '..', 'uploads', complaint.image);
      if (fs.existsSync(imgPath)) {
        fs.unlink(imgPath, (err) => {
          console.log('Failed to delete file');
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
    res.json({
      success: false,
      message: 'Error deleting complaint',
      error: err.message,
    });
  }
};

module.exports = {
  adminGetComplaints,
  adminUpdateStatus,
  adminDeleteComplaint,
};
