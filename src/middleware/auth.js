const jwt = require('jsonwebtoken');
const User = require('../modals/user');

/**
 * Authentication middleware.
 *
 * Reads the Bearer JWT from the `Authorization` header, verifies it with
 * `JWT_SECRET`, and loads the matching User document from the database.
 * On success, attaches `req.user` (the User document) and `req.token`
 * (the raw JWT string), then calls `next()`.
 * On any failure (missing/invalid token or unknown user) responds with
 * HTTP 401 `{ error: 'Please Authenticate.' }`.
 *
 * @param {import('express').Request}  req  - Express request object.
 * @param {import('express').Response} res  - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware.
 */
const auth = async (req, res, next) => {
	try {
		const token = req.header('Authorization').replace('Bearer ', '');
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		const user = await User.findOne({ _id: decoded._id, 'tokens.token': token });

		if (!user) {
			throw new Error();
		}

		req.token = token;
		req.user = user;
		next();
	} catch (e) {
		res.status(401).send({ error: 'Please Authenticate.' });
	}
};

module.exports = auth;
