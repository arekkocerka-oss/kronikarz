class PostController {
    constructor(postModel) {
        this.postModel = postModel;
    }

    async getAllPosts(req, res) {
        try {
            const posts = await this.postModel.find();
            res.status(200).json(posts);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving posts', error });
        }
    }

    async getPostById(req, res) {
        const { id } = req.params;
        try {
            const post = await this.postModel.findById(id);
            if (!post) {
                return res.status(404).json({ message: 'Post not found' });
            }
            res.status(200).json(post);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving post', error });
        }
    }
}

export default PostController;