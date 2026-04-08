const parserJson = (req, res)=> {
    return new Promise ((resolve, reject)=> {
        let body = "";

        req.on("data", (chunk)=> {
            body += chunk;

            //protecting server from high payload
            if(body.length > 1e6){
                req.socket.destroy();
                reject(new Error("Payload too large")); 
            }
        })
        req.on("end", ()=> {
            if(!body) return resolve({});
               // if body is not json
            let contentType = req.headers["content-type"]
            if(!contentType || !contentType.includes("application/json")){
                return resolve(body);
            }
            try {
                const parsed = JSON.parse(body);
                resolve(parsed)
            } catch (error) {
                reject(new Error("Invalid JSON"))
            }
        })

        req.on("error", (err)=> {
            reject(err)
        })
        


    })
}

export default parserJson