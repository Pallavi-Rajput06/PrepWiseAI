const express = require("express");
const passport =
require("passport");

const jwt =
require("jsonwebtoken");
const router = express.Router();

const { signup ,login , logout} = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.post(
	"/logout",
	logout
  );

  router.get(

	"/google",
  
	passport.authenticate(
	  "google",
	  {
		scope:
		  ["profile", "email"],
	  }
	)
  
  );

  router.get(

	"/google/callback",
  
	passport.authenticate(
	  "google",
	  {
		session: false,
		failureRedirect:
		  "/login",
	  }
	),
  
	(req, res) => {
  
	  const token =
		jwt.sign(
  
		  {
			id:
			  req.user._id,
		  },
  
		  process.env.JWT_SECRET,
  
		  {
			expiresIn:
			  "7d",
		  }
  
		);
  
	  res.redirect(
  
		`http://localhost:5173/google-success?token=${token}`
  
	  );
  
	}
  
  );







  
module.exports = router;