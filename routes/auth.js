const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const User = require("../models/user");
const {
  postLogin,
  postSignup,
  getStatus,
  updateStatus,
} = require("../controllers/auth");
const isAuth = require("../middleware/isAuth");

router.put(
  "/signup",
  [
    body("email")
      .isEmail()
      .withMessage("Please enter a valid email.")
      .custom((value, { req }) => {
        return User.findOne({ email: value }).then((userDoc) => {
          if (userDoc) {
            return Promise.reject("E-Mail address already exists!");
          }
        });
      })
      .normalizeEmail(),
    body("password").trim().isLength({ min: 5 }),
    body("name").trim().not().isEmpty(),
  ],
  postSignup
);
router.post("/login", postLogin);
router.get("/status", isAuth, getStatus);
router.patch(
  "/status",
  isAuth,
  [body("status").trim().not().isEmpty().isLength({ min: 5 })],
  updateStatus
);

module.exports = router;
