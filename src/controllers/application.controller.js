const express = require("express");
const applicationModle = require("../models/ApplicationModel");
const StudentSchema = require("../models/student.model");

// apply for internship
async function applyInternship(req, res) {
    const internshipId = req.params.internshipId;

    if (!internshipId) {
        return res.status(404).json({
            success: false,
        })
    }

    const application = await applicationModle.create({
        student: req.user._id,
        internship: internshipId
    });

    if (!application) {
        return res.status(500).json({
            success: false
        })
    };

    res.status(200).json({
        success: true,
        massage: "application submit successfully"
    })
};

// View your applications
async function viewApplication(req, res) {
    const userId = req.user._id;

    if (!userId) {
        return res.status(400).json({
            success: false,
            massage: "login first"
        })
    }

    const UserApplication = await applicationModle.find({ student: userId });


    if (!UserApplication) {
        return res.status(500).json({
            success: false,
            massage: "application not found"
        })
    };

    res.status(200).json({
        success: true,
        massage: "application info transfer successfully",
        UserApplication
    })
};

// View application details
async function ViewApplicationDetails(req, res) {
    const userId = req.params.id;

    if (!userId) {
        return res.status(400).json({
            success: false,
            massage: "login first"
        })
    };

    const internshipApplication = await applicationModle.find({ internship: userId });

    if (!internshipApplication) {
        return res.status(500).json({
            success: false,
            massage: "application not found"
        })
    };

    res.status(200).json({
        success: true,
        massage: "application info transfer successfully",
        internshipApplication
    })


};

// View applicants for an internship
async function applicants(req, res) {
    const applicants = req.params.internshipId;

    if (!applicants) {
        return res.status(400).json({
            success: false,
            massage: "application is invalid"
        })
    };
    const applicant = await applicationModle.find({
        internship: applicant
    });

    if (!applicant) {
        return res.status(500).json({
            success: false,
            massage: "cant find the applicant"
        })
    };

    res.status(200).json({
        success: true,
        massage: "applicant find successfully",
        applicant
    });

};

//Update application status
async function changStatus(req, res) {
    const application = await applicationModle.findOneAndUpdate({
        _id: req.body.id
    }, {
        status: req.body.status
    }, {
        new: true
    });
    res.status(200).json({
        success: true,
        massage: "updated successfully"
    });
};

module.exports = {
    applyInternship,
    viewApplication,
    ViewApplicationDetails,
    applicants,
    changStatus
};