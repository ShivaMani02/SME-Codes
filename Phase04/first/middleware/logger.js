// Custom logger middleware: logs each request, then calls next() to continue to the route
const logger = (req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url} ${JSON.stringify(req.body)}`);
    console.log(`Headers: ${JSON.stringify(req.headers)}`);
    //token check, auth , login, logout, session check, etc
    next();
};

module.exports = logger;
