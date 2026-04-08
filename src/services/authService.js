export const registerUser = (data) => {
    //For now i will simulate success
    return{
        id: Date.now,
        ...data,
    }
}