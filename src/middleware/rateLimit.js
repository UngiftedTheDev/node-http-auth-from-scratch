import { now } from "../utils/time.js";
import { getRateData, clearRateData, saveRateData } from "../services/rateLimitStosre.js";

const WINDOW_SIZE = 60 *1000;
const MAX_REQUESTS = 5;

export const rateLimit = (req, res, next) => {
     let ip = req.socket.remoteAddress;

     let currentTime = now()

     let data = getRateData(ip);

     if(!data){
         data = {
            count :1,
            startTime: currentTime,
         }
         saveRateData(ip, data)
         return next()
     }

     const elapsed = currentTime - data.startTime

     if(elapsed < WINDOW_SIZE){
        data.count++
       if(data.count > MAX_REQUESTS){
         return res.status(429).json({error: "Too many requests"})
       }

       return next()
     }

     //reset window
     data.count = 1
     data.startTime = currentTime;
     return next();

}