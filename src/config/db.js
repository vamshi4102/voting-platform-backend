import mongoose from "mongoose";
const connectDB = async() => {
    try {
        mongoose.connection.on("connected",() => console.log("database connnected"));
        await mongoose.connect(`${process.env.MONGO_DB_URL}/Cluster0`)
    } catch (error) {
        console.log("errror connecting db:",error?.message)
    }
}

export default connectDB;