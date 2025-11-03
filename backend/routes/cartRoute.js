import express from "express";
import {
  addToCart,
  getCartItems,
  updateCartItem,
} from "../controllers/cartController.js";
import { authUser } from "../middleware/auth.js";

const cartRoute = express.Router();

cartRoute.get("/add", authUser, addToCart);
cartRoute.post("/get", authUser, getCartItems);
cartRoute.post("/update", authUser, updateCartItem);

export default cartRoute;
