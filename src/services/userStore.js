import fs from "fs"
import path, { dirname } from "path"
import { fileURLToPath } from "url"

// get current file path
const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)
const userFile = path.join(__dirname, "../data", "users.json")


export const getUsers = ()=> {
    const data = fs.readFileSync(userFile, "utf-8");
    try {

        if(!data) return [];
        return JSON.parse(data);
    } catch (error) {
        return [] //fallback if file doesn't exist or is invalid.
    }
}

export const saveUsers = (users)=> {
    fs.writeFileSync(userFile, JSON.stringify(users, null, 2))
}