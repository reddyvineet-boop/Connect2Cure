import express from "express";
import { generateShare, getSharedInfo } from "../controllers/shareController.js";

const router = express.Router();

router.post("/generate", generateShare);
router.get("/:shareId", getSharedInfo);

export default router;
