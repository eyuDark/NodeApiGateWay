//define a function that logs details
function logger(req, res, next) {
    
    const now = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl;
    
    
    res.on('finish', () => {
        const duration = Date.now() - req._startTime;
        const status = res.statusCode;
        console.log(`[${now}] ${method} ${url} ${status} - ${duration}ms`);
        
    })
    next();
}

export default logger;