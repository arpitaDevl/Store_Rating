const { getDb } = require('../db/connection');

exports.getAllUsers = async () => {
    const db = getDb();
    const users = await db.execute("SELECT * FROM user");
    console.log(users[0]);
    return users[0];
};

exports.getUsersByName = async (name) => {
    const db = getDb();
    const [users] = await db.execute(
        "SELECT * FROM user WHERE LOWER(name) LIKE LOWER(?) OR LOWER(name) LIKE LOWER(?) OR LOWER(name) LIKE LOWER(?)",
        [`${name}%`, `%${name}`, `%${name}%`]
    );
    console.log(users); // Log the result for debugging
    return users;
};

exports.getUsersByEmail = async (email) => {
    const db = getDb();
    const [users] = await db.execute(
        "SELECT * FROM user WHERE LOWER(email) LIKE LOWER(?)",
        [`${email}%`]
    );
    console.log(users); // Log the result for debugging
    return users;
};

exports.getUsersByAddress = async (address) => {
    const db = getDb();
    const [users] = await db.execute(
        "SELECT * FROM user WHERE LOWER(address) LIKE LOWER(?) OR LOWER(address) LIKE LOWER(?) OR LOWER(address) LIKE LOWER(?)",
        [`${address}%`, `%${address}`, `%${address}%`]
    );
    console.log(users); // Log the result for debugging
    return users;
};

exports.getUsersByRole = async (role) => {
    const db = getDb();
    const [users] = await db.execute(
        "SELECT * AS roundedRating FROM user WHERE LOWER(role) = LOWER(?)",
        [role]
    );
    console.log(users); // Log the result for debugging
    return users;
};
