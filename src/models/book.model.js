import { db } from "../DB/connectionDB.js";

export const bookModel = await db.createCollection("books", {
    validator: {
        $and: [
            { title: { $exists: true } },
            { title: { $ne: "" } }
        ]
    }
});



