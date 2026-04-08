import { whitelist } from "../utils/whitelist.js";
import { ALLOWED_USER_FIELDS } from "../constants/userFields.js";
import { validatorRegister } from "../utils/validator.js";
import { registerUser } from "../services/authService.js";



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

    const user = registerUser(cleanData);
    return res.status(201).json({
        message: "User Registered",
        user,
    })


}
