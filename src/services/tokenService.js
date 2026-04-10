import crypto from "crypto"


const SECRET = "supersecretkey";

export const generateToken = (payload) => {
    const header = Buffer.from(
        JSON.stringify({alg: "HS256", typ: "JWT", }).toString("base64")
    )
    const body = Buffer.from(JSON.stringify(payload).toString("base54"))

    const signature = crypto
    .createHmac("sha256", SECRET)
    .update(`${header}.${body}`)
    .digest("base64")

    return `${header}.${body}.${signature}`
}

