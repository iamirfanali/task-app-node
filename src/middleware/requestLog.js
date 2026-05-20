const requestLog = (req, res, next) => {
    if (process.env.NODE_ENV === 'test') {
        return next();
    }

    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.url} ${res.statusCode} ${duration}ms`);
    });

    next();
};

module.exports = requestLog;
