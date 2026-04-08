import Router from "./router.js"
import MiddlewareManager from "./middleware.js"
import http from "http"
import Response from "../http/reponse.js"
import parserJson from "../http/parser.js"
import { handleError, notFound } from "./error.js"
class App{
    constructor(){
        this.router = new Router()
        this.middleware = new MiddlewareManager()
    }
    //middleware
    use(fn){
        this.middleware.use(fn)
    }
    //route registers
    get(path, handler){
        this.router.register("GET", path, handler)
    }
    post(path, handler){
        this.router.register("POST", path, handler)
    }
    put(path, handler){
        this.router.register("PUT", path, handler)
    }
    delete(path, handler){
        this.router.register("DELETE", path, handler)
    }

    listen(port){

        const server = http.createServer( async(req, res)=> {
            const response = new Response(res);
            console.log(`${req.method} ${req.url}`)
            try {
                if(req.method === "POST" || req.method === "PUT"){
                   try {
                         req.body = await parserJson(req)
                         console.log("BODY:", req.body);
                   } catch (error) {
                       return response.status(400).json({error: "Invalid Json"})
                   }
                }
                this.middleware.run(req, response, (err)=> {
                    //handle error
                    if (err) return handleError(err, req, res);

                    const result = this.router.handle(req, response);
                    if(!result) return notFound(req, response);
                })
                
                
            } catch (error) {
                handleError(error, req, response)
            }


        })
        server.listen(port, ()=> {
            console.log(`Server running om PORT: ${port}`)
        })

    }



}

export default App