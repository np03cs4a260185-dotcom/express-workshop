const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to express- About my First Server");
    
   
});
 

app.listen(4000, () => {
    console.log("Server is running on port 4000");
});
