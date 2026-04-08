export const validatorRegister = (data) => {
  const errors = [];

  if (!data.name || data.name.trim().length < 3) {
    errors.push("Name must be at least 3 characters");
  }

  if (
    !data.email ||
    !data.email.includes("@") ||
    !data.email.includes(".")
  ) {
    errors.push("Invalid email");
  }

  if (!data.password || data.password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }

  return errors;
};