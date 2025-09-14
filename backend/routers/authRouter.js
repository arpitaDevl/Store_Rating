const express = require('express');
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const { createUser, getUserByMail } = require('../databaseQuery/auth');
const jwt = require('jsonwebtoken');

authRouter.post('/register', async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message: "All filed are requried",
                error: {
                    message: "All fields are required. name, email, password, role"
                },
                success: false
            });
        }
        console.log(name, email, password, address, role)
        const saltRounds = parseInt(process.env.BCRYPT_SALT, 10);
        const hash = bcrypt.hashSync(password, saltRounds);

        const user = await createUser({ name, email, password: hash, address, role });

        const token = jwt.sign(user, process.env.JWT_PASS);

        return res.status(200).json({
            message: "Register successfully",
            data: {
                token: token,
                user: user
            },
            success: true
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to regisgter please try again",
            error: {
                message: error.message
            },
            success: false
        });
    }
});

authRouter.post('/update-password', async ()=>{

});

authRouter.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email && !password) {
            return res.status(400).json({
                message: "All filed are required",
                error: {
                    message: "All filed are required, email, password"
                },
                success: false
            })
        }

        // use bcrpy to check password is correct or not         
        const user = await getUserByMail({ email });

        const correct = await bcrypt.compare(password, user.password);

        if (!correct) {
            return res.status(401).json({
                message: "Incorrect email or password",
                error: {
                    message: "Wrong email or password"
                },
                success: false
            });
        }
        // Create token and send
        const token = jwt.sign({
            name: user.name,
            email: user.email,
            role: user.role,

        }, process.env.JWT_PASS);

        return res.status(200).json({
            message: "Login successful",
            success: true,
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                    role: user.role
                },
                token
            }
        })

    } catch (error) {
        return res.status(500).json({
            message: "Failed to login please try again",
            error: {
                message: error.message
            },
            success: false
        });
    }
});


module.exports = authRouter;