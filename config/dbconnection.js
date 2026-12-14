import mongoose from "mongoose";

const dbConnection =async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{})
// await mongoose.connect("mongodb+srv://aniketdiscover55:F1dXqUciCia3cKGK@cluster0.lfkcvum.mongodb.net/testDb");
console.log('db connect')
    }catch(err){
        console.log('db not connected')
    }
}

export default dbConnection;