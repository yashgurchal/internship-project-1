const jwt = require("jsonwebtoken");
const userSchema = require("../models/user.model");
const StudentSchema = require("../models/student.model");
const companySchema = require("../models/company.model");

// Create Student Profile
async function createStudentProfile(req, res, next) {
    try {
        const userId = req.user._id;

        const existingStudent = await StudentSchema.findOne({ user: userId });

        if (existingStudent) {
            return res.status(400).json({ message: "student profile already exists" });
        }

        let studentProfile =await StudentSchema.create({
            user: userId,
            name: req.body.name,
            profilePicture: req.body.profilePicture,
            phone: req.body.phone,
            dateOfBirth: req.body.dateOfBirth,
            gender: req.body.gender,
            education: req.body.education || [],
            skills: req.body.skills || [],
            projects: req.body.projects || [],
            resume: req.body.resume,
            github: req.body.github,
            linkedinUrl: req.body.linkedinUrl,
            portfolioUrl: req.body.portfolioUrl,
            location: req.body.location,
            preferences: req.body.preferences || {},
            isProfileComplete: req.body.isProfileComplete || false,
        });

        return res.status(201).json({
            success: true,
            message: "Student profile created successfully",
            studentProfile
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create student profile",
        });
    }
};


// Create Company Profile
async function createCompanyProfile(req, res, next) {
    try {
        const userId = req.user._id;

        const existingCompany = await companySchema.findOne({ userId });


        if (existingCompany) {
            return res.status(400).json({
                massage: "company profile already exists"
            })
        }

        let companyprofile = companySchema.create({
            name: req.body.name,
            user: userId,
            logo: req.body.logo,
            description: req.body.description,
            industry: req.body.industry,
            website: req.body.website,
            companySize: req.body.companySize,
            foundedYear: req.body.foundedYear,
            location: {
                city: req.body.location.city,
                state: req.body.location.state,
                country: req.body.location?.country || "India",
                address: req.body.location.address
            } || {},
            phone: req.body.phone,
            contactPerson: {
                name: req.body.contactPerson.name,
                designation: req.body.contactPerson.designation,
            } || {},
            linkedinUrl: req.body.linkedinUrl,

        })

        res.status(201).json({
            success: true,
            massage: "company profile created successfully",
            companyprofile

        })

    } catch (error) {
        res.status(500).json({
            success: false,
            massage: "failed to create company profile"
        })
    }
};

// profile get by user id
async function getProfileByUserId(req, res, next) {
    try {
        const userId = req.user._id;
        const role = req.user.role;

        let profile;

        if (role === "student") {
            profile = await StudentSchema.findOne({
                user: userId
            }).populate("user", "email role");
        } else if (role === "company") {
            profile = await companySchema.findOne({
                user: userId
            }).populate("user", "email role");
        } else {
            return res.status(400).json({
                success: false,
                massage: "Invalid role"
            })
        }

        if (!profile) {
            return res.status(404).json({
                success: false,
                massage: "profile not found"
            })
        };

        res.status(200).json({
            sucess: true,
            massage: " profile fetched successfully",
            profile
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to get profile by user id"
        })
    }
}

// profile update by user id
async function updateProfileByUserId(req, res, next){
 
    const userId = req.user.id;
    const role = req.user.role;

    if(role === "student"){
        const updatedProfile = await StudentSchema.findOneAndUpdate({ user: userId },{
            name: req.body.name,
            profilePicture: req.body.profilePicture,
            phone: req.body.phone,
            dateOfBirth: req.body.dateOfBirth,
            gender: req.body.gender,
            resume: req.body.resume,
            github: req.body.github,
            linkedinUrl: req.body.linkedinUrl,
            portfolioUrl: req.body.portfolioUrl,
            location: req.body.location,
        }, { new: true });
        
        if(!updatedProfile) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Student profile updated successfully",
            updatedProfile
        });
    }else if(role === "company"){
        const updatedProfile = await companySchema.findOneAndUpdate({ user: userId },{
             name: req.body.name,
            logo: req.body.logo,
            description: req.body.description,
            industry: req.body.industry,
            website: req.body.website,
            companySize: req.body.companySize,
            foundedYear: req.body.foundedYear,
            location: {
                city: req.body.location.city,
                state: req.body.location.state,
                country: req.body.location?.country || "India",
                address: req.body.location.address
            } || {},
            phone: req.body.phone,
            contactPerson: {
                name: req.body.contactPerson.name,
                designation: req.body.contactPerson.designation,
            } || {},
            linkedinUrl: req.body.linkedinUrl,
    },{ new: true });

        if(!updatedProfile) {
            return res.status(404).json({
                success: false,
                message: "Company profile not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Company profile updated successfully",
            updatedProfile
        });
    }else{
        res.status(400).json({
            success: false,
            message: "Invalid role"
        });
    }
  
}

// Export the functions
module.exports = {
    createStudentProfile,
    createCompanyProfile,
    getProfileByUserId,
    updateProfileByUserId
};