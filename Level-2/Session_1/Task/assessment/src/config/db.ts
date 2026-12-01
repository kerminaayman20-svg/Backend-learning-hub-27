import mongoose from "mongoose";
// Done
export const connectDB = async (): Promise<void> => {
  // TODO: read process.env.MONGO_URI
  try{
    const MONGO_URI=process.env.MONGO_URI;
    if(MONGO_URI){
      await mongoose.connect(MONGO_URI);
      console.log("Database connected sucessfully");
    }
  }catch(err){
    console.log("Failed to connect");
    console.log(err);
  }
  // TODO: connect with mongoose, log success
  // TODO: on failure log the error and exit the process (process.exit(1))
  throw new Error("Not implemented");
};
