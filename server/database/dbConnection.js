const mongoose = require("mongoose");

const connectionString = process.env.DBCONNECTIONSTRING;

mongoose.connect(connectionString).then((res) => {

    console.log("mongodb atlas connected success fully!!!");
 
}).catch((err) => {
    console.log("mongodb connected failed");
    console.log(err);
  });
