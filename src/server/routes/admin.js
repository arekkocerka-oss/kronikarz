const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Route to create a new post
router.post('/posts', adminController.createPost);

// Route to delete a post
router.delete('/posts/:id', adminController.deletePost);

// Export the router
module.exports = router;