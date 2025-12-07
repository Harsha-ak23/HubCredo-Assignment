import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongo = await mongoose.connect(process.env.MONGO_URL);
    console.log("DB successfully connected : ", mongo.connection.host);
  } catch (error) {
    console.log("Database connection failed : ", error.message);
    process.exit(1);
  }
};

export default connectDB;
