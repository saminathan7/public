const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (make sure MongoDB is running on your system)
mongoose
  .connect("mongodb://127.0.0.1:27017/rechargeDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Define Schema
const rechargeSchema = new mongoose.Schema({
  mobile: String,
  operator: String,
  plan: String,
  amount: Number,
  paymentMethod: String,
  paymentInfo: String,
  status: { type: String, default: "Success" },
  txnId: String,
  date: { type: Date, default: Date.now },
});

// ✅ Create Model
const Recharge = mongoose.model("Recharge", rechargeSchema);

// ✅ Routes
app.get("/api/plans", (req, res) => {
  res.json([
    { id: "p-jio-1", operator: "Jio", name: "Unlimited + 2GB/day", price: 299, validity: "28 days", type: "Prepaid" },
    { id: "p-air-1", operator: "Airtel", name: "1GB/day basic", price: 199, validity: "28 days", type: "Prepaid" },
  ]);
});

app.post("/api/recharge", async (req, res) => {
  const txnId = "TXN-" + Math.random().toString(36).substr(2, 8).toUpperCase();
  const recharge = new Recharge({ ...req.body, txnId });

  await recharge.save();
  console.log("💾 Saved Recharge:", recharge);

  res.json({ message: "Recharge Successful", txnId });
});

app.get("/api/history", async (req, res) => {
  const history = await Recharge.find().sort({ date: -1 });
  res.json(history);
});

// ✅ Start Server
app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
