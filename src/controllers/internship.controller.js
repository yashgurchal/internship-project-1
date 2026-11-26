const expresss = require("express");
const InternshipModle = require("../models/internship.model");

// create internshhip 
async function createInternship(req, res, next) {
    const { title, description, location, duration } = req.body;

    const companyid = req.user._id;

    if (!companyid) {
        return res.status(500).json({
            success: false,
            massage: "somthing get wrong"
        });
    }

    const Internship = await InternshipModle.create({
        title,
        description,
        company: companyid,
        location,
        duration,
        requiredSkills: req.body.requiredSkills,
        workMode: req.body.workMode,
        stipend: req.body.stipend,
        eligibility: req.body.eligibility,
        openings: req.body.openings,
        applicationDeadline: req.body.applicationDeadline,

    });

    if (!Internship) {
        return res.status(500).json({
            success: false,
            massage: " somthing get wrong"
        })
    }

    return res.status(201).json({
        success: true,
        message: "Internship created successfully",
        Internship
    });

};

// get internships
async function getInternship(req, res, next) {
    const internships = await InternshipModle.find();

    res.status(200).json({
        success: true,
        massage: "data send successfull",
        internships
    })
};

// get internship by id
async function getInternshipById(req, res, next) {
    try {
        const internshipId = req.params.id;

        const internshipbyId = await InternshipModle.findOne({
            _id: internshipId
        });

        return res.status(200).json({
            success: true,
            massage: "data transfer successfully",
            internshipbyId
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            massage: "somthing went wrong"
        })
    }
};

// Delete an internship
async function deleteInternship(req, res) {
    const id = req.params.id;

    await InternshipModle.findOneAndDelete({
        _id: id
    });

    res.status(200).json({
        success: true,
        massage: "account deleted sccessfully"
    })
}

// update internships
async function updateInternship(req, res) {


    // Prevent updating restricted fields
    const allowedUpdates = ["title", "description", "location", "duration", "requiredSkills", "workMode", "stipend", "eligibility", "openings", "applicationDeadline"];
    const updates = {};
    for (const key of allowedUpdates) {
        if (req.body[key] !== undefined) {
            updates[key] = req.body[key];
        }
    }


    const updatedInternship = await InternshipModle.findOneAndUpdate({
        _id: req.params.id
    },
        { $set: updates },
        { returnDocument: "after" }
    );

    res.status(200).json({
        success: true,
        massage: "ingternship updated successfully",
        updatedInternship
    })
};
module.exports = {
    createInternship,
    getInternship,
    getInternshipById,
    deleteInternship,
    updateInternship
}