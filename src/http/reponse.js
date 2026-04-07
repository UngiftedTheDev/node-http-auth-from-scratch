class Response{
    constructor(res){
        this.res = res;
    }

    status(code){
        this.res.statusCode = code;
        return this; // allows for chaining
    }

   send(data) {
    if (typeof data === "object") {
      this.res.setHeader("Content-Type", "application/json");
      return this.res.end(JSON.stringify(data));
    }

    return this.res.end(data);
  }
    json(data){
        this.res.setHeader("Content-Type", "application/json");
        this.res.end(JSON.stringify(data));
    }

}

export default Response;