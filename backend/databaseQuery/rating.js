const { getDb } = require('../db/connection');

exports.createRating = async ({ rating, store_id, user_id }) => {
    const db = getDb();
    const res = await db.execute(
        "INSERT INTO ratings(store_id, user_id, rating) VALUES (?, ?, ?)",
        [store_id, user_id, rating]
    );
    return {
        rating,
        store_id,
        user_id
    };
}

exports.updateRating = async ({ rating, store_id, user_id }) => {
    const db = getDb();
    const updatedStore = await db.execute(
        "UPDATE ratings SET rating = ? WHERE store_id = ? AND user_id = ?",
        [rating, store_id, user_id]
    );
    console.log(updatedStore);
    return updatedStore;
};

exports.getRating = async ({ store_id }) => {
    const db = getDb();
    const [rows] = await db.execute(
        "SELECT AVG(rating) AS average_rating FROM ratings WHERE store_id = ?",
        [store_id]
    );
    console.log(rows)
    const average = rows[0].average_rating;
    console.log(average)
    return {
        store_id,
        average_rating: average
    };
};

exports.getAllStoreRatings = async ({ store_id }) => {
  const db = getDb();
  const [rows] = await db.execute(
    `SELECT r.store_id, s.name AS store_name, r.rating, r.message, r.user_id
     FROM ratings r
     JOIN stores s ON r.store_id = s.id
     WHERE r.store_id = ?
     ORDER BY r.created_at DESC`,
    [store_id] // ✅ pass store_id as parameter
  );

  return rows;
};

exports.getAllRatings = async () => {
    const db = getDb();
    const [rows] = await db.execute(
        `SELECT r.store_id, s.name AS store_name, r.rating, r.message, r.user_id 
     FROM ratings r
     JOIN stores s ON r.store_id = s.id
     ORDER BY r.created_at DESC`
    );

    return rows; // [{store_id, store_name, rating, message, user_id}, ...]
};

exports.isRatingExists = async ({ store_id, user_id }) => {
    const db = getDb();
    const stores = await db.execute("select count(id) as count from ratings where store_id = ? and user_id = ?",
        [store_id, user_id]
    );
    console.log(stores[0][0].count == 0 ? false : true);
    return stores[0][0].count == 0 ? false : true;
}