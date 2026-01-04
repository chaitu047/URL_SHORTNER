import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const { connection } = await mongoose.connect(process.env.MONGO_CONNECTION_STR);
        console.log(`databse connected successfully at port ${connection.port}`);
    }
    catch (e) {
        console.log('failed to connect db');
        process.exit(1);
    }
}

export default connectDB;