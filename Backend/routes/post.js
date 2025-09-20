import express from "express";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE POST
router.post("/", authMiddleware, async (req, res) => {
  try {
    const newPost = new Post({ content: req.body.content, user: req.user._id });
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL POSTS
router.get("/", authMiddleware, async (req, res) => {
  try {
    const posts = await Post.find().populate("user", "username email").populate("comments");
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE POST
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Unauthorized" });

    post.content = req.body.content || post.content;
    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE POST
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Unauthorized" });

    await Comment.deleteMany({ post: post._id }); // remove associated comments
    await post.remove();
    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ADD COMMENT
router.post("/:id/comments", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const newComment = new Comment({
      text: req.body.text,
      user: req.user._id,
      post: post._id
    });

    const savedComment = await newComment.save();
    post.comments.push(savedComment._id);
    await post.save();

    const populatedPost = await Post.findById(post._id)
      .populate("comments")
      .populate("user", "username");

    res.status(201).json(populatedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
export default router;
