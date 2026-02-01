const express = require("express");
const MenuItem = require("../models/MenuItem");
const router = express.Router();

// GET all menu items with filters
router.get("/", async(req,res)=>{
  const {category, availability, minPrice, maxPrice} = req.query;
  let filter = {};
  if(category) filter.category = category;
  if(availability) filter.isAvailable = availability==="true";
  if(minPrice || maxPrice){
    filter.price = {};
    if(minPrice) filter.price.$gte = Number(minPrice);
    if(maxPrice) filter.price.$lte = Number(maxPrice);
  }
  const items = await MenuItem.find(filter);
  res.json(items);
});

// Search
router.get("/search", async(req,res)=>{
  const q = req.query.q;
  if(!q) return res.json([]);
  const items = await MenuItem.find({ $text: {$search:q} });
  res.json(items);
});

// Get single
router.get("/:id", async(req,res)=>{
  const item = await MenuItem.findById(req.params.id);
  res.json(item);
});

// Create
router.post("/", async(req,res)=>{
  const item = await MenuItem.create(req.body);
  res.json(item);
});

// Update
router.put("/:id", async(req,res)=>{
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(item);
});

// Delete
router.delete("/:id", async(req,res)=>{
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted"});
});

// Toggle availability
router.patch("/:id/availability", async(req,res)=>{
  const item = await MenuItem.findById(req.params.id);
  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
});

module.exports = router;
