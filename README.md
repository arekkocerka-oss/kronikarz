# Kronikarz

Kronikarz is a simple and user-friendly blogging platform that allows an admin to create and manage posts. This project is structured to separate concerns between the server-side and client-side functionalities, ensuring maintainability and scalability.

## Project Structure

```
Kronikarz
├── src
│   ├── server
│   │   ├── app.js                # Main entry point for the server
│   │   ├── routes
│   │   │   ├── admin.js          # Routes for admin functionalities
│   │   │   └── posts.js          # Routes for public post functionalities
│   │   ├── controllers
│   │   │   ├── adminController.js # Controller for admin actions
│   │   │   └── postController.js  # Controller for post actions
│   │   ├── models
│   │   │   ├── user.js            # User model for admin
│   │   │   └── post.js            # Post model for blog posts
│   │   └── db
│   │       └── index.js           # Database connection handling
│   ├── client
│   │   ├── index.html             # Main HTML file for the website
│   │   ├── admin.html             # Admin dashboard HTML file
│   │   ├── css
│   │   │   └── styles.css         # CSS styles for the website
│   │   └── js
│   │       ├── main.js            # Main client-side JavaScript
│   │       └── admin.js           # JavaScript for admin dashboard
│   └── utils
│       └── auth.js                # Authentication utility functions
├── public
│   ├── css                         # Directory for static CSS files
│   └── js                          # Directory for static JavaScript files
├── config
│   └── default.json               # Configuration settings
├── data
│   └── schema.sql                 # SQL schema for database setup
├── package.json                    # npm configuration file
├── .env.example                    # Example environment variables
└── README.md                      # Project documentation
```

## Features

- **Admin Dashboard**: A dedicated interface for the admin to manage posts.
- **Post Management**: Admin can create, edit, and delete posts.
- **User Authentication**: Secure login for the admin to access the dashboard.
- **Responsive Design**: The website is designed to be visually appealing and user-friendly.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd Kronikarz
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the database:
   - Create a database and run the SQL schema located in `data/schema.sql`.

4. Configure environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

5. Start the server:
   ```
   npm start
   ```

6. Access the website:
   - Open your browser and navigate to `http://localhost:3000`.

## Usage

- To log in as an admin, navigate to the admin page and enter your credentials.
- Use the admin dashboard to create and manage blog posts.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.