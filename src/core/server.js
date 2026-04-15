import { getAllUsers, loginUser, register } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { rateLimit } from "../middleware/rateLimit.js";
import App from "./app.js";

const app = new App();
const PORT = 3000;

//middlewares
app.use((req, res, next)=> {
    if(req.url === "/blocked"){
        res.status(403).json({message: "Unauthorized"})
        return
    }
    next();
})
app.use((req, res, next)=> {
    if(req.url === "/userPage"){
       return authMiddleware(req, res, next)
    }
    next();
})
// app.use((req, res, next)=> {
//     if(req.url === "/login"){
//        return rateLimit(req, res, next)
//     }
//     next();
// })

app.use((req, res, next)=> {
    if(req.url){
       return rateLimit(req, res, next)
    }
    next();
})

//routes
app.get("/", (req, res)=> {
    res.send(`<h1> Welcome to the Home Page </h1>`)
})
app.get("/userPage", (req, res)=> {
    res.send(`<h1> Welcome to the User Page </h1>`)
})
//getting all users
app.get("/getAllUsers", getAllUsers)

app.post("/blocked", (req, res)=> {
    res.send("You should not be seeing this")
})
app.post("/register", register);

app.post("/login", loginUser)

// server
app.listen(PORT)