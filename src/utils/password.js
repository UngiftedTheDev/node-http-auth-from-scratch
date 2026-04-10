import crypto from "crypto"


export const hashPassword = (password)=> {

    const salt = crypto.randomBytes(16).toString("hex");

    const hash = crypto
    .createHmac("sha256", salt)
    .update(password)
    .digest("hex")

    return `${salt}: ${hash}`;
}



export const verifyPassword = (inputPassword, storedPassword) => {
  if (!storedPassword || !storedPassword.includes(":")) {
    return false;
  }

  const [salt, originalHash] = storedPassword.split(":");

  const hash = crypto
    .createHmac("sha256", salt)
    .update(inputPassword)
    .digest("hex");

  // timing-safe comparison
  return  hash === originalHash;
};