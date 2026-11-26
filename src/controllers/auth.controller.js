const userSchema = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ragistration controller
async function userRegisterController(req, res, next) {
    const { email, password, role } = req.body;


    const exist = await userSchema.findOne({
        email
    })

    if (exist) {
        return res.send("email allredy exist")
    } else {


        bcrypt.hash(password, 10, async function (err, hash) {
            // Store hash in your password DB.
            const user = await userSchema.create({
                email,
                password: hash,
                role
            });

            let token = jwt.sign({ email: user.email, id: user._id }, process.env.JWT_SECRET);
            res.cookie("token", token);
            res.send("user created successfully");

        });

    }
}

// login controller
async function userLoginController(req, res, next) {

    const { email, password } = req.body;

    const user = await userSchema.findOne({ email });

    if (!user) {
        return res.status(404).json({
            success: false,
            massage: "user not found"
        })
    };

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
        return res.status(401).json({
            success: false,
            massage: "invalid email or password"
        })
    };

    let token = jwt.sign({ email: email, id: user._id }, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(200).json({
        success: true,
        massage: " user login successfully"
    });
};
// logout controller
function userLogoutController(req, res, next) {
    res.clearCookie("token").status(200).json({
        success: true,
        massage: "user logout successfully"
    })
};

module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController
}