import crypto from "crypto"
export const createUser = ({name, email, password}) => {
    return {
        id: crypto.randomUUID(),
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
    };

};