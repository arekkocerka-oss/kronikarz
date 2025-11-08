class AdminController {
    constructor(postModel) {
        this.postModel = postModel;
    }

    async createPost(req, res) {
        const { title, content } = req.body;
        try {
            const newPost = await this.postModel.create({ title, content, author: req.user.id });
            res.status(201).json(newPost);
        } catch (error) {
            res.status(500).json({ message: 'Error creating post', error });
        }
    }

    async deletePost(req, res) {
        const { id } = req.params;
        try {
            const deletedPost = await this.postModel.findByIdAndDelete(id);
            if (!deletedPost) {
                return res.status(404).json({ message: 'Post not found' });
            }
            res.status(200).json({ message: 'Post deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting post', error });
        }
    }
}

export default AdminController;