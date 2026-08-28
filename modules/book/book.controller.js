import { Router } from "express";
import { aggregate, aggregatee, aggregatte, createBook, deleteBooks, findAlll, findBook, findBooks, finddbook, insertMany, lookup, updateBook } from "./book.service.js";
import { successResponse } from "../../src/common/response.js";
const router = Router()
router.post("/", async (req,res)=>{
    const data = await createBook(req.body)
    return successResponse({res,status:201,data})
})
router.post("/many", async (req,res)=>{
    const data = await insertMany(req.body)
    return successResponse({res,status:201,data})
})
router.patch("/future", async (req,res)=>{
    const data = await updateBook(req.body)
    return successResponse({res,status:200,data})
})
router.get("/find", async (req,res)=>{
    const data = await findBook(req.body)
    return successResponse({res,data})
})
router.get("/findAll", async (req,res)=>{
    const data = await findBooks(req.body)
    return successResponse({res,data})
})
router.get("/findboooks", async (req,res)=>{
    const data = await findBooks(req.body)
    return successResponse({res,data})
})
router.get("/findboookss", async (req,res)=>{
    const data = await findBooks(req.body)
    return successResponse({res,data})
})
router.get("/finddbook", async (req,res)=>{
    const data = await finddbook(req.body)
    return successResponse({res,data})
})
router.get("/findAlll", async (req,res)=>{
    const data = await findAlll(req.body)
    return successResponse({res,data})
})
router.delete("/delete", async (req,res)=>{
    const data = await deleteBooks(req.body)
    return successResponse({res,data})
})
router.get("/aggregate", async (req,res)=>{
    const data = await aggregate(req.body)
    return successResponse({res,data})
})
router.get("/aggregatee", async (req,res)=>{
    const data = await aggregatee(req.body)
    return successResponse({res,data})
})
router.get("/aggregatte", async (req,res)=>{
    const data = await aggregatte(req.body)
    return successResponse({res,data})
})
router.get("/lookup", async (req,res)=>{
    const data = await lookup(req.body)
    return successResponse({res,data})
})
export default router