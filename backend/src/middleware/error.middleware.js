
const errorHandler = (err, req, res, next) => {
    console.error("Application error:", err);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.statusCode
            ? err.message
            : "Internal server error"
    });
};

export default errorHandler;
