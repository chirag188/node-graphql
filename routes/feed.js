const express = require("express");
const { body } = require("express-validator");
const { getPosts, createPost, getSinglePost, editPost, deletePost } = require("../controllers/feed");

const isAuth = require("../middleware/isAuth");
const router = express.Router();

router.get("/posts", isAuth, getPosts);
router.post(
  "/posts",
  isAuth,
  [
    body("title").isString().isLength({ min: 5 }).trim(),
    body("content").isString().isLength({ min: 5 }).trim(),
  ],
  createPost
);

router.get("/post/:postId", isAuth, getSinglePost);
router.put("/post/:postId",
  isAuth,
  [
    body("title").isString().isLength({ min: 5 }).trim(),
    body("content").isString().isLength({ min: 5 }).trim(),
  ], editPost);

router.delete("/post/:postId", isAuth, deletePost);

module.exports = router;
