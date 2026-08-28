import { MongoClient } from "mongodb";
import { DB_NAME, DB_URI } from "../config/config.js";
 const client = new MongoClient(DB_URI,{serverSelectionTimeoutMS:5000})
 export const bootsrab = async (app,port)=>{
    try {
        await client.connect()
        console.log("DB connected successfully");
        app.listen(port,()=>{
            console.log(`server is running on port ${port}`);
            
        })
        
    } catch (error) {
        console.log("fail to connect");
        console.log(error);
           
    }
 }
 export const db = client.db(DB_NAME)
