const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const userData = {
            full_name: req.body.full_name,
            email: req.body.email,
            password: hashedPassword
        };

        userModel.createUser(userData, (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Registration successful" });
        });

    } catch (error) {
        res.status(500).json(error);
    }
};
const loginUser = (req, res) => {
    const { email, password } = req.body;

    userModel.getUserByEmail(email, async (err, results) => {
        if (err) return res.status(500).json(err);

        if (results.length === 0) {
            return res.status(401).json({ message: "User not found" });
        }

        const user = results[0];
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({ message: "Invalid password" });
        }

        res.json({
            message: "Login successful",
            user_id: user.user_id,
            full_name: user.full_name
        });
    });
};