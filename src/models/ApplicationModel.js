const mongoose = require("mongoose")

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
    },


    // Current application status
    status: {
      type: String,
      enum: [
        "Applied",
        "Under Review",
        "Shortlisted",
        "Interview",
        "Selected",
        "Rejected",
        "Withdrawn",
      ],
      default: "Applied",
    },

    // Company feedback / rejection reason
    recruiterNote: {
      type: String,
      trim: true,
    },

    // Interview information
    interview: {
      scheduledAt: {
        type: Date,
      },

      mode: {
        type: String,
        enum: ["Online", "Offline"],
      },

      meetingLink: {
        type: String,
      },

      location: {
        type: String,
      },
    },

    appliedAt: {
      type: Date,
      default: Date.now,
    },

    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent the same student from applying to the same internship twice
applicationSchema.index(
  { student: 1, internship: 1 },
  { unique: true }
);

const Application = mongoose.model(
  "Application",
  applicationSchema
);

module.exports =  Application;