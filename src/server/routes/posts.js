const express = require('express');
const router = express.Router();
const PostController = require('../controllers/postController');
const postController = new PostController();

// Route to get all posts
router.get('/', postController.getAllPosts);

// Route to get a single post by ID
router.get('/:id', postController.getPostById);

module.exports = router;