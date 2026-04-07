const repository = require("../repository/repository.js");

exports.add = (req, res) => {

    const { a, b } = req.body;

    const result = repository.addNumbers(a, b);

    res.json({
        operation: "addition",
        result: result
    });
};