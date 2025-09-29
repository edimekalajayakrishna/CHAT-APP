import mongoose from "mongoose";
const connectToMongoDb=async()=>{
    try{
   await mongoose.connect(process.env.MONGO_DB_URL)
   console.log("connection succesful to mongodb")
    }catch(err){
     console.log("error while connecting mongodb")
    }
}
export default connectToMongoDb;
