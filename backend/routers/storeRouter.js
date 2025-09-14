const express = require('express');
const storeRouter = express.Router();
const { createStore } = require('../databaseQuery/store')
const { createRating, isRatingExists, updateRating, getRating, getAllRatings , getAllStoreRatings} = require('../databaseQuery/rating')
const {getAllStores} = require('../databaseQuery/store')

storeRouter.get('/get-rating', async (req, res) => {
    console.log("Rating")
    try {
        const { store_id } = req.query;
        const rating = await getRating({ store_id });
        return res.status(200).json({
            message: "Store ratings",
            data: {
                rating
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to get ratings",
            error: {
                message: error.message,
                error
            }
        })
    }
});
storeRouter.get('/get-store-all-ratings', async (req, res) => {
  try {
    const { store_id } = req.query; // get store_id from query
    if (!store_id) {
      return res.status(400).json({ message: "store_id is required" });
    }

    const ratings = await getAllStoreRatings({ store_id });
    return res.status(200).json({
      message: "Store ratings",
      data: ratings
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get ratings",
      error: { message: error.message, error }
    });
  }
});
// route
storeRouter.get('/get-all-ratings', async (req, res) => {
  try {
    const ratings = await getAllRatings();
    return res.status(200).json({
      message: "All store ratings",
      data: ratings
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get ratings",
      error: {
        message: error.message,
        error
      }
    });
  }
});

storeRouter.post('/create-store', async (req, res) => {
    try {
        const { name, email, address, owner_id, store_owner_email } = req.body;
        console.log(name, email, address, owner_id);

        const store = await createStore({ name, email, address, owner_id });

        res.status(200).json({
            message: "Store created successfully",
            data: {
                store
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to create store, please try again",
            error: {
                message: error.message,
                stack: error.stack
            }
        });
    }
});

storeRouter.get('/get-all-stores', async (req, res) => {
  try {
    const stores = await getAllStores();
    return res.status(200).json({
      message: "All stores",
      data: stores
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch stores",
      error: {
        message: error.message,
        error
      }
    });
  }
});
storeRouter.post('/ratings', async (req, res) => {
    try {
        const { rating, store_id } = req.body;
        const user_id = 1;
        console.log(rating, store_id);

        const ratingExists = await isRatingExists({ user_id, store_id });
        console.log(ratingExists)
        if (ratingExists) {
            return res.status(400).json({
                message: "You have already rated this store."
            });
        }

        const rate = await createRating({ rating, store_id, user_id });

        return res.status(200).json({
            message: "Rating submitted successfully",
            data: {
                rating: rate
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to submit rating",
            error: {
                message: error.message,
                stack: error.stack
            }
        });
    }
});

storeRouter.post('/update-rating', async (req, res) => {
    try {
        const { rating, store_id, user_id } = req.body;

        const result = await updateRating({ rating, store_id, user_id });

        return res.status(200).json({
            message: "Rating updated successfully",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update rating. Please try again.",
            error: {
                message: error.message,
                stack: error.stack
            }
        });
    }
});

module.exports = storeRouter;