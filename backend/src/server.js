require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const chatRoutes = require("./routes/chatRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const session =
require("express-session");

const passport =
require("./config/passport");
const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use(

  session({

    secret:
      "prepwise-secret",

    resave: false,

    saveUninitialized: false,

  })

);

app.use(
  passport.initialize()
);

app.use(
  passport.session()
);

app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/assessment" , assessmentRoutes);
app.get("/", (req, res) => {
  res.send("PrepWise AI Backend Running 🚀");
});
app.use("/api/test", testRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});