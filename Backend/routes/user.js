import express from "express";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// FOLLOW
router.post("/:id/follow", authMiddleware, async (req, res) => {
  try {
    if (req.user._id.toString() === req.params.id) return res.status(400).json({ message: "Cannot follow yourself" });

    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user._id);
    if (!userToFollow) return res.status(404).json({ message: "User not found" });

    if (!userToFollow.followers.includes(currentUser._id)) {
      userToFollow.followers.push(currentUser._id);
      currentUser.following.push(userToFollow._id);

      await userToFollow.save();
      await currentUser.save();

      return res.json({ message: `You followed ${userToFollow.username}` });
    } else {
      return res.status(400).json({ message: "Already following" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UNFOLLOW
router.post("/:id/unfollow", authMiddleware, async (req, res) => {
  try {
    const userToUnfollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user._id);
    if (!userToUnfollow) return res.status(404).json({ message: "User not found" });

    userToUnfollow.followers = userToUnfollow.followers.filter(f => f.toString() !== currentUser._id.toString());
    currentUser.following = currentUser.following.filter(f => f.toString() !== userToUnfollow._id.toString());

    await userToUnfollow.save();
    await currentUser.save();

    res.json({ message: `You unfollowed ${userToUnfollow.username}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET followers
router.get("/:id/followers", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("followers", "username email");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ followers: user.followers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET following
router.get("/:id/following", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("following", "username email");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ following: user.following });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
