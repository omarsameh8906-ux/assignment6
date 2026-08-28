import { Router } from "express";
import { createLog } from "./log.service.js";
import { successResponse } from "../../src/common/response.js";
const router = Router()
router.post("/", async (req,res)=>{
    const data = await createLog(req.body)
    return successResponse({res,status:201,data})
})
export default router