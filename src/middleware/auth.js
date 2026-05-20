const jwt = require('jsonwebtoken');
const User = require('../modals/user');

/**
 * Authentication middleware.
 *
 * Reads the `Authorization` header, expects a Bearer JWT, verifies it with
 * `JWT_SECRET`, and loads the matching User document from the database.
 * On success, attaches `req.user` (User document) and `req.token` (raw JWT)
 * then calls `next()`.
 * On any failure (missing/invalid token, unknown user) responds with
 * HTTP 401 `{ error: 'Please Authenticate.' }`.
 *
 * @param {import('express').Request}  req  - Express request object.
 * @param {import('express').Response} res  - Express response object.
 * @param {import('express').NextFunction} next - Express next function.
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
