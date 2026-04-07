class Router{
    constructor(){
        this.routes = [];
    }

    register(method, path, handler){
        this.routes.push({method, path, handler})
    }
    
    handle(req, res){
        const {method, url} = req;
        
        for(const route of this.routes){
            if(method === route.method && url === route.path){
                return route.handler(req, res);
            }
        }
        return false; // signals not found

    }

}

export default Router