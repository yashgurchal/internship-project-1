const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        // Basic Information
        name: {
            type: String,
            required: true,
            trim: true,
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },
        
        profilePicture: {
            type: String,
            default: "",
        },

        // Student Information
        phone: {
            type: String,
            trim: true,
        },

        dateOfBirth: {
            type: Date,
        },

        gender: {
            type: String,
            enum: ["Male", "Female", "Other"],
        },

        // Education
        education: [
            {
                degree: {
                    type: String,
                    required: true,
                },

                institution: {
                    type: String,
                    required: true,
                },

                fieldOfStudy: {
                    type: String,
                },

                startYear: {
                    type: Number,
                },

                endYear: {
                    type: Number,
                },

                grade: {
                    type: String,
                },
            },
        ],

        // Skills
        skills: [
            {
                type: String,
                trim: true,
            },
        ],

        // Projects
        projects: [
            {
                title: {
                    type: String,
                },

                description: {
                    type: String,
                },

                technologies: [
                    {
                        type: String,
                    },
                ],

                githubUrl: {
                    type: String,
                },

                liveUrl: {
                    type: String,
                },
            },
        ],

        // Resume
        resume: {
            url: {
                type: String,
            },

            publicId: {
                type: String,
            },
        },

        // Social Links
        githubUrl: {
            type: String,
        },

        linkedinUrl: {
            type: String,
        },

        portfolioUrl: {
            type: String,
        },

        // Location
        location: {
            city: {
                type: String,
            },

            state: {
                type: String,
            },

            country: {
                type: String,
                default: "India",
            },
        },

        // Internship Preferences
        preferences: {
            preferredRoles: [
                {
                    type: String,
                },
            ],

            preferredLocations: [
                {
                    type: String,
                },
            ],

            workMode: {
                type: String,
                enum: ["Remote", "On-site", "Hybrid", "Any"],
                default: "Any",
            }
        },

        // Profile status
        isProfileComplete: {
            type: Boolean,
            default: false,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;