class MiddlewareManager{

    constructor(){
        this.middlewares = [];
    }

    use(fn){
        this.middlewares.push(fn)
    }

    run(req, res, done){
        let index = 0;

        const next = (err)=> {

             // Handle errors
         if (err) return done(err);

            if(index >=  this.middlewares.length) return done(); // this finishes the functions

            let called = false; // per middleware protection
            const safeNext = (err) => {
                if(called) return; // this executes if it calls twice especially for uncontrolled libraries or behaviours
                called = true;
                next(err)
            }

            try {
                
                const middleware = this.middlewares[index++]; 
                middleware(req, res, safeNext);
            } catch (error) {
                safeNext(error);
            }
        }
        next(err)

    }

}

export default MiddlewareManager;