exports.validateInput = (req, res, next) => {

    const { a, b } = req.body;

    if (a === undefined || b === undefined) {
        return res.status(400).json({
            error: "Both 'a' and 'b' are required"
        });
    }

    if (typeof a !== "number" || typeof b !== "number") {
        return res.status(400).json({
            error: "'a' and 'b' must be numbers"
        });
    }

    next();
};