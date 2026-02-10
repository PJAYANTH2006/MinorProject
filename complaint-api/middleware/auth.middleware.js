const adminAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    
    if (authHeader && authHeader === 'tech-admin-token') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied: Admin privileges required' });
    }
};

module.exports = adminAuth;
