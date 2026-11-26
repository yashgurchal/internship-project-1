const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
    {
        // Company that posted the internship
        company: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Company",
            required: true,
        },

        // Internship basic information
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        // Skills required for the internship
        requiredSkills: [
            {
                type: String,
                trim: true,
            },
        ],

        // Internship details

        duration: {
            type: String,
            default: "Months",
        },

        workMode: {
            type: String,
            enum: ["Remote", "On-site", "Hybrid"],
            required: true,
        },

        location: {
            city: {
                type: String,
                trim: true,
            },

            state: {
                type: String,
                trim: true,
            },

            country: {
                type: String,
                default: "India",
                trim: true,
            },
        },

        // Stipend
        stipend: {
            isPaid: {
                type: Boolean,
                default: false,
            },

            amount: {
                type: Number,
                default: 0,
                min: 0,
            },

            currency: {
                type: String,
                default: "INR",
            },

        },

        // Eligibility
        eligibility: {
            education: [
                {
                    type: String,
                    trim: true,
                },
            ],

            minimumYear: {
                type: Number,
                min: 1,
                max: 5,
            },

            minimumCGPA: {
                type: Number,
                min: 0,
                max: 10,
            },
        },

        // Number of positions
        openings: {
            type: Number,
            required: true,
            min: 1,
            default: 1,
        },

        // Application deadline
        applicationDeadline: {
            type: Date,
            required: true,
        },

        // Internship start date
        startDate: {
            type: Date,
            default: Date.now
        },

        // Useful for search/filtering
        isActive: {
            type: Boolean,
            default: true,
        },

    },
    {
        timestamps: true,
    }
);

// Useful indexes
internshipSchema.index({ company: 1 });
internshipSchema.index({ status: 1 });
internshipSchema.index({ category: 1 });
internshipSchema.index({ requiredSkills: 1 });
internshipSchema.index({ workMode: 1 });
internshipSchema.index({ "location.city": 1 });
internshipSchema.index({ applicationDeadline: 1 });

const Internship = mongoose.model(
    "Internship",
    internshipSchema
);

module.exports =  Internship;