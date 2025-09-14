const { getDb } = require('../db/connection');

exports.createStore = async ({ name, email, address, owner_id }) => {
    const db = getDb();
    await db.execute(
        "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)",
        [name, email, address, owner_id]
    );

    return {
        name,
        email,
        address,
        owner_id
    };
};



exports.getAllStores = async () => {
    const db = getDb();
    const stores = await db.execute("SELECT * FROM stores");
    console.log(stores[0]);
    return stores[0];
};

exports.getStoresByName = async (name) => {
    const db = getDb();
    const [stores] = await db.execute(
        "SELECT * FROM stores WHERE LOWER(name) LIKE LOWER(?) OR LOWER(name) LIKE LOWER(?) OR LOWER(name) LIKE LOWER(?)",
        [`${name}%`, `%${name}`, `%${name}%`]
    );
    console.log(stores); // Log the result for debugging
    return stores;
};

exports.getStoresByEmail = async (email) => {
    const db = getDb();
    const [stores] = await db.execute(
        "SELECT * FROM stores WHERE LOWER(email) LIKE LOWER(?)",
        [`${email}%`]
    );
    console.log(stores); // Log the result for debugging
    return stores;
};

exports.getStoresByAddress = async (address) => {
    const db = getDb();
    const [stores] = await db.execute(
        "SELECT * FROM stores WHERE LOWER(address) LIKE LOWER(?) OR LOWER(address) LIKE LOWER(?) OR LOWER(address) LIKE LOWER(?)",
        [`${address}%`, `%${address}`, `%${address}%`]
    );
    console.log(stores); // Log the result for debugging
    return stores;
};

exports.getStoresByRating = async (rating) => {
    const db = getDb();
    const [stores] = await db.execute(
        "SELECT *, ROUND(rating) AS roundedRating FROM stores WHERE rating = ?",
        [rating]
    );
    console.log(stores);
    return stores;
};
