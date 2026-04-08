
export const whitelist = (obj, allowedFields)=> {
    let result = {};

    for(const key of allowedFields){
        if(obj[key] !== undefined){
            return result[key] = obj[key]
        }
    }
    return result;
}