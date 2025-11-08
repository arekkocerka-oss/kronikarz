document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('postForm');
    const postList = document.getElementById('postList');

    postForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(postForm);
        const postData = {
            title: formData.get('title'),
            content: formData.get('content'),
        };

        try {
            const response = await fetch('/api/admin/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(postData),
            });

            if (response.ok) {
                const newPost = await response.json();
                addPostToList(newPost);
                postForm.reset();
            } else {
                console.error('Failed to create post');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });

    const addPostToList = (post) => {
        const postItem = document.createElement('li');
        postItem.textContent = `${post.title}: ${post.content}`;
        postList.appendChild(postItem);
    };
});