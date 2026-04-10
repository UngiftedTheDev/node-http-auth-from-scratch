import { whitelist } from "../utils/whitelist.js";
import { ALLOWED_USER_FIELDS } from "../constants/userFields.js";
import { validatorRegister } from "../utils/validator.js";
import { loginUserService, registerUserService } from "../services/authService.js";
import { getUsers } from "../services/userStore.js";



export const register = (req, res) => {
  

    const cleanData = whitelist(req.body, ALLOWED_USER_FIELDS);
    //Normalization
    if(cleanData.email){
       cleanData.email = cleanData.email.toLowerCase()
    }
    const errors = validatorRegister(cleanData);
    if(errors.length > 0){
        return res.status(400).json({errors})
    }

    try {
        const user = registerUserService(cleanData);
       return res.status(201).json({
        message: "User Registered sucessfully",
        user:{
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        }
       })
        
    } catch (error) {
        return res.status(400).json({
            error: error.message
        })
    }

}
 
//Login users
export const loginUser = (req, res)=> {
    try {

        const token = loginUserService(req.body);
        return res.status(200).json({
            message: "Login Sucessful",
            token
        })

    } catch (error) {
        return res.status(401).json({
        error: error.message,
    });
    }
}





export const getAllUsers = (req, res)=> {
    try {
        const users = getUsers()
        return res.status(200).json({
            users
        })
    } catch (error) {
        return res.status(400).json({
            error: error.message
        })
    }
}