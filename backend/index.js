const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

dns.setServers(['8.8.8.8', '1.1.1.1']);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("mongo connect"))
  .catch((err) => console.log(err));


const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const User = mongoose.model('User', UserSchema);


app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Username or Email already exists" });
    }

    await User.create({ username, email, password });
    res.json({ success: true, message: "Registered successfully!" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid username or password" });
    }

    res.json({
      success: true,
      message: "Login successful!",
      username: user.username
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// --- PRODUCT SCHEMA & ROUTES ---
const ProductSchema1 = new mongoose.Schema({
  productname: String,
  category: String,
  price: String,
  pricediscounted: String,
  offerpercentage: String,
  Ratings: Number,
  Ratingusers: Number,
  image: String,
  description: String,
  stock: String
});

const Prod = mongoose.model('Prod', ProductSchema1);

app.post("/add", async (req, res) => {
  try {
    const prod = await Prod.create(req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/add', async (req, res) => {
  try {
    const prod = await Prod.find();
    res.send(prod);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log("App is working on localhost:" + PORT);
});