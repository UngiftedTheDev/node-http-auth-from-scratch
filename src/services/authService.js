import {hashPassword, verifyPassword} from "../utils/password.js"
import {createUser} from "../model/userModel.js"
import {getUsers, saveUsers} from "./userStore.js"
import { generateToken } from "./tokenService.js"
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

export const loginUserService = (data)=> {
    const users = getUsers()
    //check for matching email
    const user = users.find((u)=> u.email.toLowerCase() === data.email.toLowerCase())
    if(!user) throw new Error("Invalid credentials");


    if (!data.email || !data.password) {
        throw new Error("Invalid credentials");
    }
    //checking for matching password
    const isValid = verifyPassword(data.password, user.password)
    if(!isValid) throw new Error("Invalid credentials");

    //generate token
    const token = generateToken({
        id: user.id,
        email: user.email
    })
    return token;
}