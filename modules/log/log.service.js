import { logModel } from "../../src/models/log.model.js"

export const createLog = async (inputs)=>{
    const log = await logModel.insertOne(inputs)
    return log
}
export const insertLog = async (inputs)=>{
    const log = await logModel.insertOne(inputs)
    return log
}