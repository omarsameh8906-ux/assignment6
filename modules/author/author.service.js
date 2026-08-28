import { authorModel } from "../../src/models/author.model.js"

export const createAuthor = async(inputs)=>{
   const author = await authorModel.insertOne(inputs) 
   return author
}