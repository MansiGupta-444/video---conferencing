import express from "express";
import {createServer} from "node:http";
import {Server} from "socket.io";
import mongoose from "mongoose";
import connectToSocket  from "./controllers/socket.js";
import cors from "cors";
import userRoutes from "./routes/user_routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port" ,(process.env.port || 8000))
app.use(cors());
app.use(express.json());  
app.use(express.urlencoded({
    limit: "40kb",
    extended: true
}));

app.use("/api/v1/users",userRoutes);
const start = async()=>{
    const connectionDb = await mongoose.connect("mongodb+srv://mansigupta8080_db_user:bt7krJ0ybLWbnSi7@cluster0.xdghg4l.mongodb.net/?appName=Cluster0")
    // console.log(`mongo connected Db host : ${connectionDb.connection.host}`);
    server.listen(app.get("port"), () =>  {
        console.log("Listening on port 8000")
    });
} 
start();
