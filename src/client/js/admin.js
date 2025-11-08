document.addEventListener('DOMContentLoaded', function() {
    const postForm = document.getElementById('postForm');
    const titleInput = document.getElementById('title');
    const contentInput = document.getElementById('content');
    const messageDiv = document.getElementById('message');

    postForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const title = titleInput.value;
        const content = contentInput.value;

        if (title === '' || content === '') {
            messageDiv.textContent = 'Please fill in all fields.';
            return;
        }

        const postData = {
            title: title,
            content: content
        };

        fetch('/api/admin/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            messageDiv.textContent = 'Post added successfully!';
            titleInput.value = '';
            contentInput.value = '';
        })
        .catch(error => {
            messageDiv.textContent = 'Error adding post: ' + error.message;
        });
    });
});