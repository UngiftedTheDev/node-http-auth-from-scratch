import crypto from "crypto";

const SECRET = "supersecretkey";

export const generateToken = (payload) => {
  const header = Buffer.from(
    JSON.stringify({ alg: "HS256", typ: "JWT" })
  ).toString("base64");

  const body = Buffer.from(
    JSON.stringify(payload)
  ).toString("base64");

  const signature = crypto
    .createHmac("sha256", SECRET)
    .update(`${header}.${body}`)
    .digest("base64");

  return `${header}.${body}.${signature}`;
};

export const verifyToken = (token) => {
   try {
     const [header, body, signature] = token.split(".");

    const expectedSignature = crypto
    .createHmac("sha256", SECRET)
    .update(`${header}.${body}`)
    .digest("base64")

   

    if(signature !== expectedSignature){
        return null;
    }

    const payload = JSON.parse(Buffer.from(body, "base64").toString())
    return payload;
   } catch (error) {
        return null;
   }
}
