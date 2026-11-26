const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
    {
        // Basic information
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

        logo: {
            type: String,
            default: "",
        },

        // Company information
        description: {
            type: String,
            trim: true,
        },

        industry: {
            type: String,
            trim: true,
        },

        website: {
            type: String,
            trim: true,
        },

        companySize: {
            type: String,
            enum: [
                "1-10",
                "11-50",
                "51-200",
                "201-500",
                "501-1000",
                "1000+",
            ],
        },

        foundedYear: {
            type: Number,
        },

        // Location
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

            address: {
                type: String,
                trim: true,
            },
        },

        // Contact information
        phone: {
            type: String,
            trim: true,
        },

        contactPerson: {
            name: {
                type: String,
                trim: true,
            },

            designation: {
                type: String,
                trim: true,
            },
        },

        // Social links
        linkedinUrl: {
            type: String,
            trim: true,
        },

        // Company verification
        isVerified: {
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

companySchema.index({ name: 1 });
companySchema.index({ industry: 1 });
companySchema.index({ "location.city": 1 });

const Company = mongoose.model("Company", companySchema);

module.exports = Company;