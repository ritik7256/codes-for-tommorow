import express from 'express';
import { getData } from '../controller/data.controller.js';
import ratelimiter from '../middleware/ratelimiter.js';

const router=express.Router();

router.get("/data",ratelimiter,getData);

export default router;
