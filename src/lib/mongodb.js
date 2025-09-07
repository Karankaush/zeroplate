import mongoose from 'mongoose';

export async function connectDB(){
    try{
        if(mongoose.connection.readyState){
            console.log("Already connected");
        }
        console.log("DB Connecting");
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB connected");
        
    } catch(err){
        console.log(err);  
    }
}