const jwt = require('jsonwebtoken');

/**
 * Protect middleware - verifies JWT in Authorization header and attaches user id to req.user
 */
const protect = (req, res, next) => {
	// Check for 'Bearer <token>' in the Authorization header
	const authHeader = req.headers.authorization || req.headers.Authorization;
	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		return res.status(401).json({ message: 'Not authorized, no token provided' });
	}

	const token = authHeader.split(' ')[1];

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		// Attach the user's ID (from token payload) to the request object
		req.user = decoded.id;
		return next();
	} catch (err) {
		// Token verification failed
		return res.status(401).json({ message: 'Not authorized, token failed' });
	}
};

module.exports = protect;