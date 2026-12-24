require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const HoldingsModel = require("./models/HoldingsModel");
const PositionsModel = require("./models/PositionsModel");
const OrdersModel = require("./models/OrdersModel");

const cors = require("cors");
const bodyParser = require("body-parser");

const PORT = process.env.PORT || 8080;
const url = process.env.MONGO_URL;
const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/allHoldings", async (req, res) => {
  const holdings = await HoldingsModel.find({});
  res.json(holdings);
});

app.get("/allPositions", async (req, res) => {
  const positions = await PositionsModel.find({});
  res.json(positions);
});

app.post("/addOrder", async (req, res) => {
  const order = {
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  };
  let newOrder = new OrdersModel(order);
  newOrder.save();
  res.json("added new order");
});

app.listen(PORT, () => {
  console.log("incoming req.");
  mongoose.connect(url);
  console.log("DB connected");
});
