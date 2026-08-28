import { bookModel } from "../../src/models/book.model.js"

export const createBook = async (inputs)=>{
    const book = await bookModel.insertOne(inputs)
    return book 
}
export const insertBook = async (inputs)=>{

    const book = await bookModel.insertOne(inputs)

    return book

}
export const insertMany = async (inputs)=>{
    const books = await bookModel.insertMany(inputs)
    return books
}
export const updateBook = async ()=>{
    const books = await bookModel.updateOne(
        {title:"future"},
        {$set:{year:2022}}
    )
    return books
}
export const findBook = async ()=>{
    const book = await bookModel.findOne({title:"Brave New World"})
    return book
}
export const findBooks = async ()=>{
    const books = await bookModel.find({
        year:{
            $gt:1925,
            $lt:2022
        }
    }).toArray()
    return books
}
export const findBoooks = async ()=>{
    const books = await bookModel.find({
        genres: "Science Fiction"
    }).toArray()
    return books
}
export const findBoookss = async ()=>{
    const books = await bookModel.find()
    .sort({year:-1})
    .skip(2)
    .limit(3)
    .toArray()
    return books
}
export const finddbook = async ()=>{
    const books = await bookModel.find({
        year:{$type:"int"}
    }).toArray()
    return books
}
export const findAlll = async ()=>{
    const books = await bookModel.find({
        genres:{
            $nin:["Horror","Science Fiction"]
        }
    }).toArray()
    return books
}
export const deleteBooks = async ()=>{
    const books = await bookModel.deleteMany({
        year:{$lt:2000}
    })
    return books
}
export const aggregate = async ()=>{
     const books = await bookModel.aggregate([
    {
        $match: {
            year: { $gt: 2000 }
        }
    },
    {
        $sort: {
            year: -1
        }
    }
]).toArray();

return books;
}
export const aggregatee = async ()=>{
    const books = await bookModel.aggregate([
    {
        $match: {
            year: { $gt: 2000 }
        }
    },
    {
        $project: {
            _id: 0,
            title: 1,
            author: 1,
            year: 1
        }
    }
]).toArray();

return books;
}
export const aggregatte = async ()=>{
    const books = await bookModel.aggregate([
    {
        $unwind: "$genres"
    }
]).toArray();

return books;
}
export const lookup = async ()=>{
    const books = await bookModel.aggregate([
    {
        $lookup: {
            from: "logs",
            localField: "title",
            foreignField: "title",
            as: "logs"
        }
    }
]).toArray();

return books;
}
