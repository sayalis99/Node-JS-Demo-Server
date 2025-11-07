import { Router } from "express";
import locationController from "../controllers/locationController.js"; // ✅ include .js

const router = Router();

router.get("/getLatLong", locationController.getLatLong);


export default router; 
