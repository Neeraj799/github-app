import express from "express";
import { searchRepos } from "../controllers/gitController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/search/:keyword", auth, searchRepos);

export default router;
