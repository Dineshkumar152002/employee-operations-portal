function errorHandler(error, req, res, next) {

    console.log("Global Error Handler");

console.error("Time:", new Date());

console.error("Method:", req.method);

console.error("URL:", req.originalUrl);

console.error("IP:", req.ip);

console.error("Error:", error.message);

    res.status(500).json({
        message: "Internal Server Error"
    });

}

module.exports = errorHandler;