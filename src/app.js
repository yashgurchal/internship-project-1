const express = require('express');
const authRouter = require("./routes/auth.routes");
const profileRouter = require("./routes/profile.routes");
const cookieParser = require("cookie-parser");
const internshipRouter = require("./routes/internship.routes");
const applicationRouter = require("./routes/application.routes")

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended :true}));





// authentication routes
app.use("/api/auth" , authRouter );


// profile routes
app.use("/api/profile" , profileRouter );

// internship routes
app.use("/api/internships", internshipRouter);

// application routes
app.use("/api/applications", applicationRouter)



module.exports = app;