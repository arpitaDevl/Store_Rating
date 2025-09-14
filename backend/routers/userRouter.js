const express = require('express');
const userRouter = express.Router();
const {getAllStores, getStoresByName, getStoresByAddress} = require('../databaseQuery/store');

userRouter.get('/get-stores', async (req, res) => {
    try {
        const { filter, value } = req.query;
        if (filter === 'name') {
            // get store by name
            const stores = await getStoresByName(value);

            return res.status(200).json({
                message: "stores by name",
                data: {
                    stores
                }
            })
        }
        if (filter == 'address') {
            // get store address
            const stores = await getStoresByAddress(value);

            return res.status(200).json({
                message: "stores by address",
                data: {
                    stores
                }
            });
        }
        const stores = getAllStores();
        return res.status(200).json ({
            message: "All stores",
            data: {
                stores
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "unable to get stores please try again",
            error: {
                message: error.message
            }
        });
    }
});

userRouter.post('/rating', async (req, res) => {
    try {
        const { storeid, rating } = req.body;
        if (!storeid || !rating) {
            return res.status(401).json({
                message: "All filed are reqired",
                error: {
                    message: "All filed are required storeid, rating"
                }
            });
        }
        if (rating > 5) {
            return res.status(401).json({
                message: "Invalid data",
                error: {
                    message: "Rating range is 0 to 5"
                }
            });
        }
        // Add rating to store 
        const store = {};
        
        return res.status(200).json({
            message: "Rating added successfully",
            data: {
                store
            }
        })
        
    } catch (error) {
        return res.status(500).json({
            message: "Failed to add rating",
            error: {
                message: error.message
            }
        })
    }
});


module.exports = userRouter;