const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');

// Create Post
router.post('/posts', async (req, res) => {
  try {
    const { text } = req.body;
    const user = await User.findById(req.user.id); // Assuming JWT middleware
    const post = new Post({ user: user._id, text });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Posts
router.get('/posts', async (req, res) => {
  try {
    const posts = await Post.find().populate('user').sort('-createdAt');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;