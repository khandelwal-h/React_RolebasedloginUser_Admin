const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ----------------- Hardcoded Admin -----------------
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

// ----------------- MongoDB -----------------
mongoose.connect("mongodb://127.0.0.1:27017/roleApp")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ----------------- Models -----------------
const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String,
  role: { type: String, default: "user" }
});

const Data = mongoose.model("Data", {
  title: String,
  description: String
});

// **Enquiry model**
const Enquiry = mongoose.model("Enquiry", {
  name: String,
  email: String,
  mobile: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

// ----------------- Signup -----------------
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.json({ msg: "Signup successful" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ----------------- Login -----------------
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Admin login
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.json({
        _id: "admin123",
        name: "Admin",
        email: ADMIN_EMAIL,
        role: "admin"
      });
    }

    // User login
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ msg: "Invalid credentials" });

    res.json(user);
  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ----------------- Add Data (Admin) -----------------
app.post("/add-data", async (req, res) => {
  try {
    const { title, description } = req.body;
    const data = new Data({ title, description });
    await data.save();
    res.json({ msg: "Data Added" });
  } catch (err) {
    console.log("Add data error:", err);
    res.status(500).json({ msg: "Error adding data" });
  }
});

// ----------------- Get Data -----------------
app.get("/data", async (req, res) => {
  try {
    const data = await Data.find();
    res.json(data);
  } catch (err) {
    console.log("Get data error:", err);
    res.status(500).json({ msg: "Error fetching data" });
  }
});

// ----------------- Get Users -----------------
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.log("Get users error:", err);
    res.status(500).json({ msg: "Error fetching users" });
  }
});

// ----------------- Enquiry POST (User submits) -----------------
// POST /enquiry (User submits)
app.post("/enquiry", async (req, res) => {
  try {
    console.log("Request body:", req.body);  // <-- Add this
    const { name, email, mobile, message } = req.body;

    if (!name || !email || !mobile || !message) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const newEnquiry = new Enquiry({ name, email, mobile, message });
    await newEnquiry.save();
    console.log("Enquiry saved:", newEnquiry); // <-- Add this
    res.json({ msg: "Enquiry submitted successfully" });
  } catch (err) {
    console.log("Enquiry submit error:", err);
    res.status(500).json({ msg: "Error submitting enquiry" });
  }
});

// GET /enquiries (Admin fetches)
app.get("/enquiries", async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    console.log("Get enquiries error:", err);
    res.status(500).json({ msg: "Error fetching enquiries" });
  }
});
// ----------------- Server -----------------
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});