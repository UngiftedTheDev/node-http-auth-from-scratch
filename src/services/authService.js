import {hashPassword} from "../utils/password.js"
import {createUser} from "../model/userModel.js"
import {getUsers, saveUsers} from "./userStore.js"
export const registerUserService = (data) => {
    const users = getUsers()
    const existing = users.find(
  (u) => u.email.toLowerCase() === data.email.toLowerCase()
);
    if(existing){
        throw new Error("Email already exists");     
    }
    // hashing password
   const hashedPassword = hashPassword(data.password);

    const newUser = createUser({
        ...data,
        password: hashedPassword
    })
    users.push(newUser);
    saveUsers(users)
    return newUser;

}