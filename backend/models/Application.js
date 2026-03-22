const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  resumeUrl: {
    type: String
  },
  coverLetter: {
    type: String
  },
  status: {
    type: String,
    enum: ['Pending', 'Shortlisted', 'Interviewing', 'Rejected', 'Hired'],
    default: 'Pending'
  }
}, { timestamps: true });

// Ensure a student can only apply to a job once
applicationSchema.index({ student: 1, job: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
