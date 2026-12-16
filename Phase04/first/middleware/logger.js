// Custom logger middleware: logs each request, then calls next() to continue to the route
const logger = (req, res, next) => {
    const bodyText = req.body ? ` ${JSON.stringify(req.body)}` : '';
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}${bodyText}`);
    next();
};

module.exports = logger;
