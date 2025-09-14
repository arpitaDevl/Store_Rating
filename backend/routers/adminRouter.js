const express = require('express');
const   adminRouter = express.Router();
const { getData } = require('../databaseQuery/admin');
const { getStoresByName, getStoresByEmail, getStoresByAddress, getStoresByRating, getAllStores } = require('../databaseQuery/store');
const { getUsersByName, getUsersByEmail, getUsersByAddress, getUsersByRole, getAllUsers } = require('../databaseQuery/user');

adminRouter.get('/tota-data', async (req, res) => {
    try {
        // get all users   
        
        const data = await getData();
        res.status(200).json({
            message: "Total users, stores & ratings",
            data: {
                data
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to load data",
            error: {
                message: error.message
            }
        })
    }
});


adminRouter.get('/stores', async (req, res) => {
    try {
        const { filter, value } = req.query;
        console.log(filter, value)
        if (filter == 'name') {
            // get stores by name
            const stores = await getStoresByName(value);

            return res.status(200).json({
                message: "stores by name",
                data: {
                    stores
                }
            })
        }
        if (filter == 'email') {
            // get all stores by email
            const stores = await getStoresByEmail(value);

            return res.status(200).json({
                message: "stores by email",
                data: {
                    stores
                }
            })
        }
        if (filter == 'address') {
            // get stores address
            const stores = await getStoresByAddress(value);

            return res.status(200).json({
                message: "stores by address",
                data: {
                    stores
                }
            })
        }
        if (filter == 'rating') {
            // get stores rating
            const stores = await getStoresByRating(value);

            return res.status(200).json({
                message: "stores by rating",
                data: {
                    stores
                }
            })
        }
        const stores = await getAllStores();
        return res.status(200).json({
            message: "All stores",
            data: {
                stores
            }
        })
    } catch (error) {
        return res.status(500).json({
            message: "Failed to load data",
            error: {
                message: error.message
            }
        })
    }
});


adminRouter.get('/users', async (req, res) => {
    try {
        const { filter, value } = req.query;
        console.log(value)
        if (filter == 'name') {
            // get users by name
            const users = await getUsersByName(value);
            return res.status(200).json({
                message: "users by name",
                data: {
                    users
                }
            })
        }
        if (filter == 'email') {
            // get all users by email
            const users = await getUsersByEmail(value);

            return res.status(200).json({
                message: "users by email",
                data: {
                    users
                }
            })
        }
        if (filter == 'address') {
            // get users address
            const users = await getUsersByAddress(value);

            return res.status(200).json({
                message: "users by email",
                data: {
                    users
                }
            });
        }
        if (filter == 'role') {
            // get users role
            const users = await getUsersByRole(value);

            return res.status(200).json({
                message: "users by role",
                data: {
                    users
                }
            });
        }
        const users = await getAllUsers();
        return res.status(200).json({
            message: "All users",
            data: {
                users
            }
        })
    } catch (error) {
        return res.status(500).json({
            message: "Failed to get data",
            error: {
                message: error.message
            }
        });
    }
});

adminRouter.get('/user-info/:email', async (req, res) => {
    try {
        const { email } = req.params;
        // get user from DB

        const user = {};

        if (user.role == 'admin') {
            return res.status(200).json({
                message: "user info admin",
                data: {
                    role: 'admin',
                    userinfo: user,
                    rating: ''
                }
            });
        }
        if (user.role == 'user') {
            return res.status(200).json({
                message: "users info admin",
                data: {
                    role: 'user',
                    user: user
                }
            })
        }
    } catch (error) {

    }
});


module.exports = adminRouter;