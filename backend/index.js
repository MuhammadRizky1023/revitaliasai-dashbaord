const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const wilayahRoutes = require("./routes/wilayahRoutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Koneksi MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/data-source", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected to data-source"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/wilayah", wilayahRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
