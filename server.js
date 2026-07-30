const express=require("express");
const bodyParser=require("body-parser");
const session=require("express-session");

const app=express();
app.use(express.json());
app.use(express.static("public"));
require ("dotenv").config();
app.use(bodyParser.urlencoded({extended:true}));

app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{maxAge:20 * 60 *1000}
}));

app.use("/", require("./routes/auth"));

app.listen(3000, ()=>{

    const PORT=3000;
    console.log(`app is live on http://localhost:${PORT}`);
})