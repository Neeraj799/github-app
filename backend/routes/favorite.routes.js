import express from "express";
import {
  addFavorite,
  deleteFavorite,
  getFavorites,
} from "../controllers/favoriteController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/create", auth, addFavorite);

router.get("/", auth, getFavorites);

router.delete("/:id", auth, deleteFavorite);

export default router;
