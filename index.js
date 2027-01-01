require("dotenv").config();
const express= require("express");
const PORT = process.env.PORT;
const path = require("path");
const userRoute = require("./routes/user");
const staticRoute = require("./routes/staticRoute");
const cookieParser = require("cookie-parser");
const auth  = require("./middlewares/auth");


const app= express();

//connecting to mongodb
const connectToMongoDb = require("./connection"); 
connectToMongoDb(process.env.MONGOURL);


//setting view engine
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

//common middlewares
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

//routes
app.use("/", staticRoute);
app.use("/user", userRoute);


app.listen(PORT, ()=> console.log(`server started at PORT ${PORT}`));