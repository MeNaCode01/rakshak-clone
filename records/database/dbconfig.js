import mongoose from "mongoose";

const connect = async() =>{
    try {
        const mongoUri = process.env.MONGODB_URI || "mongodb+srv://pat:1234@cluster0.dozkaef.mongodb.net/rakshak_records?retryWrites=true&w=majority";
        
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Successfully connected to MongoDB Atlas database.");
    } catch (error) {
        console.log("Error while connecting to database:", error);
    }
}

export default connect;