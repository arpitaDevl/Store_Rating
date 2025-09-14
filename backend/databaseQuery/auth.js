const {getDb} = require('../db/connection');

exports.createUser = async ({name, email, password, address, role})=>{
    const db = getDb();
    const user = await db.execute(`insert into user(name, email, address, password, role) values(?,?,?,?,?)`, 
        [name, email, address, password, role]
    );  
    return {
        name,
        email,
        role
    }
}

exports.getUserByMail = async ({ email }) => {
    const db = getDb();
    const [user] = await db.execute('SELECT * FROM user WHERE email = ?', [email]);
    console.log(user[0]);
    return user[0];
};