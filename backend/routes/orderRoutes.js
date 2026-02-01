const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

// Get orders with pagination + status
router.get("/", async(req,res)=>{
  const {page=1, limit=5, status} = req.query;
  let filter = {};
  if(status) filter.status = status;

  const orders = await Order.find(filter)
    .skip((page-1)*limit)
    .limit(Number(limit))
    .sort({createdAt:-1});

  res.json(orders);
});

// Get single populated
router.get("/:id", async(req,res)=>{
  const order = await Order.findById(req.params.id).populate("items.menuItem");
  res.json(order);
});

// Create order
router.post("/", async(req,res)=>{
  const order = await Order.create(req.body);
  res.json(order);
});

// Update status
router.patch("/:id/status", async(req,res)=>{
  const order = await Order.findById(req.params.id);
  order.status = req.body.status;
  await order.save();
  res.json(order);
});

module.exports = router;
