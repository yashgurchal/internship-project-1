const jwt = require("jsonwebtoken");
const userSchema = require("../models/user.model");


async function authMiddleware(req, res, next) {
    let decoded = jwt.verify(req.cookies.token, process.env.JWT_SECRET);

    let user = await userSchema.findById(decoded.id);

    if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
    };

    req.user = user;
    next();

};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to perform this action",
            });
        }

        next();
    };
};

module.exports = {
    authMiddleware,
    authorize
};