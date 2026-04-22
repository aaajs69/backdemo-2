const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || "defaultsecret"

app.get("/secret",(req,res)=> {
    res.send ("backend is running with");
});
app.get("/",(req,res)=> {
    res.send ("secret is:"+SECRET);
});
app.listen(PORT, () => {
console.log("server is running on port" + PORT)
});