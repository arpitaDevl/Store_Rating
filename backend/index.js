require('dotenv').config();
const express = require('express');
const app = express();
const cors = require("cors")

app.use(
  cors({
    origin: "http://localhost:3000",   // allow everyone
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);
const authRouter = require('./routers/authRouter');
const adminRouter = require('./routers/adminRouter');
const userRouter = require('./routers/userRouter')
const storeAdmin = require('./routers/storeAdmin');
const storeRouter = require('./routers/storeRouter');
const {connectDb} = require('./db/connection')

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/auth', authRouter);
app.use('/admin', adminRouter);
app.use('/store-admin', storeAdmin);
app.use('/stores', storeRouter);
app.use('/users', userRouter);


app.use('/users', userRouter);

app.get('/', (req, res) => {
    res.send("Healthy");
});

app.listen(process.env.PORT || 3000, async() => {
    console.log(`Server is Running on port ${process.env.PORT || 3000}`);
    await connectDb();
});