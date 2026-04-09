import { getAllUsers, register } from "../controllers/authController.js";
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

//routes
app.get("/", (req, res)=> {
    res.send(`<h1> Welcome to the Home Page </h1>`)
})
//getting all users
app.get("/getAllUsers", getAllUsers)

app.post("/blocked", (req, res)=> {
    res.send("You should not be seeing this")
})
app.post("/register", register);

app.post("/login", (req, res)=> {
    res.json({
        body: req.body
    })
})

// server
app.listen(PORT)