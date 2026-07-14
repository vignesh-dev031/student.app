const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/register", (req, res) => {

    const { name, email } = req.body;

    res.json({
        message: "Registration Successful!",
        student: {
            name,
            email
        }
    });

});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});