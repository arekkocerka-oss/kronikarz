function authenticateAdmin(username, password) {
    const adminCredentials = {
        username: process.env.ADMIN_USERNAME,
        password: process.env.ADMIN_PASSWORD
    };

    return username === adminCredentials.username && password === adminCredentials.password;
}

function isAuthenticated(req, res, next) {
    if (req.session && req.session.isAuthenticated) {
        return next();
    }
    res.redirect('/admin/login');
}

module.exports = {
    authenticateAdmin,
    isAuthenticated
};