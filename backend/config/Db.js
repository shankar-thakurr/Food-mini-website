const mongoose = require("mongoose");

//function mongoDB database connection

 const ConnectDB = async () =>{
    try {
        await  mongoose.connect(process.env.CONNECTION_STRING);
        console.log(`Connection to DB is Success${mongoose.connection.host}`);
    } catch (error) {
        console.log("DB Error", error)
    }
}


module.exports = ConnectDB;