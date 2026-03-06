import mongoose from "mongoose";

export default async function connnectDB() {
    if (mongoose.connections[0].readyState) return;

    await mongoose
        // ! is a non null assertion meaning string will exist in env file
        .connect(process.env.MONGO_DB!, {
            dbName: process.env.DB_NAME
        })
        .catch((e) => {
            console.log("Error connecting to database.")
            throw e;
        })
};