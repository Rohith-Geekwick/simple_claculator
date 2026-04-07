const express = require("express");
const router = require("../router/router.js");

const app = express();

app.use(express.json());

// Base route
app.use("/cal_api", router);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});