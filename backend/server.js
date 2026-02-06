const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();   // ← IMPORTANT (no custom path)

const mailRoutes = require("./routes/mailRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Check if .env loaded
console.log("Loaded URI:", process.env.MONGO_URI);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

app.use("/api/mail", mailRoutes);

app.listen(5000, () => console.log("🚀 Server running on port 5000"));