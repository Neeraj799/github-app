import express from "express";
import { searchRepos } from "../controllers/gitController.js";

const router = express.Router();

router.get("/search/:keyword", searchRepos);

export default router;
