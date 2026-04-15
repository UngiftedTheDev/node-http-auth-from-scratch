
let store = {}
export const getRateData = (ip) => {
    return store[ip]

}

export const saveRateData = (ip, data) => {
    store[ip] = data;
}

export const clearRateData = (ip) => {
    delete store[ip];
}