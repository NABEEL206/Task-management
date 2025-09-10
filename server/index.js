// steps to define express server
require('dotenv').config()
const express = require("express");
const cors = require("cors");
// ------------
const router = require('./routes/router')
require('./database/dbConnection')

// ------------
const server = express();

server.use(cors());
server.use(express.json());
server.use(router)
server.use("/uploads",express.static('./uploads'))

const PORT = 3000 || process.env.PORT;

server.listen(PORT, () => {
  console.log(
    `pfserver started in PORT ${PORT} and waiting for client request`
  );
});













