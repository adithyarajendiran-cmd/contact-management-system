const mongoose = require("mongoose")
async function connectDB() {
    try{
        await mongoose.connect("mongodb://localhost:27017/School")
        console.log("Mongodb Connected Successfully")
    }
    catch(error){
        console.log(error)
    }
}
module.exports = connectDB;
