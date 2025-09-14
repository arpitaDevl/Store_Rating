const express = require('express');
const storeAdmin = express.Router();

storeAdmin.get('/get-rating', async (req, res)=>{
    try{
        const users = [];
        const averageRating = "12";
        return res.status(200).json({
            message: "User rating of the store",
            data: {
                usersRatings,
                averageRating
            }
        });
    }catch(error){
        return res.status(500).json({
            message: "Failed to load rating please try again!",
            error: {
                message: error.message
            }
        })
    }
});


module.exports = storeAdmin;