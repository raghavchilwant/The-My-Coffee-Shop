const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// MIDDLEWARE
app.use(cors());

app.use(express.json());

app.use(express.static("public"));

// MONGODB CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/coffeeshop")

.then(() => {

    console.log("MongoDB Connected");

})

.catch((err) => {

    console.log(err);

});

// ORDER SCHEMA
const orderSchema = new mongoose.Schema({

    username: String,

    items: Object,

    total: Number,

    date: String

});

const Order = mongoose.model("Order", orderSchema);

// USER SCHEMA
const userSchema = new mongoose.Schema({

    username: String,

    password: String,

    role: String

});

const User = mongoose.model("User", userSchema);

// SAVE USER API
app.post("/saveUser", async (req, res) => {

    console.log(req.body);

    try {

        const existingUser = await User.findOne({

            username: req.body.username

        });

        if (existingUser) {

            return res.json({

                message: "User Already Exists"

            });

        }

        const user = new User({

            username: req.body.username,

            password: req.body.password,

            role: req.body.role

        });

        await user.save();

        console.log("USER SAVED");

        res.json({

            message: "User Saved"

        });

    }

    catch(err) {

        console.log(err);

        res.json({

            message: "FAILED"

        });

    }

});

// SAVE ORDER API
app.post("/saveOrder", async (req, res) => {

    console.log(req.body);

    try {

        const order = new Order({

            username: req.body.username,

            items: req.body.items,

            total: req.body.total,

            date: req.body.date

        });

        await order.save();

        console.log("ORDER SAVED");

        res.json({

            message: "Order Saved"

        });

    }

    catch(err) {

        console.log(err);

        res.json({

            message: "SAVE FAILED"

        });

    }

});

// HOME PAGE
app.get("/", (req, res) => {

    res.sendFile(__dirname + "/public/index.html");

});
app.get("/getOrders/:username", async (req, res) => {

    try {

        const orders = await Order.find({

            username: req.params.username

        });

        res.json(orders);

    }

    catch(err) {

        console.log(err);

        res.json([]);

    }

});
// SERVER
app.listen(3000, () => {

    console.log("Server Running on Port 3000");

});
app.listen(3000, () => {

    console.log("MongoDB Connected");

    console.log("Server Running on Port 3000");

    console.log("http://localhost:3000");

});