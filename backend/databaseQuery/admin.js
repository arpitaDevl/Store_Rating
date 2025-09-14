const { getDb } = require('../db/connection');

exports.getData = async () => {
    const db = getDb();
    const [usersResult, storesResult, ratingsResult] = await Promise.all([
        db.execute("SELECT COUNT(id) AS totalUsers FROM user"),
        db.execute("SELECT COUNT(id) AS totalStores FROM stores"),
        db.execute("SELECT COUNT(id) AS totalRatings FROM ratings")
    ]);
    const totalUsers = usersResult[0][0].totalUsers;
    const totalStores = storesResult[0][0].totalStores;
    const totalRatings = ratingsResult[0][0].totalRatings;
    return {
        totalUsers,
        totalStores,
        totalRatings
    };
}