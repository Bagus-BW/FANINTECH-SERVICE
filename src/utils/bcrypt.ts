import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;
const APP_SALT = process.env.APP_SALT || "";

if (!APP_SALT) {
  throw new Error(
    "❌ FATAL ERROR: APP_SALT environment variable is required but not set!\n" +
    "Please set APP_SALT in your .env file or environment variables."
  );
}

export async function hashPassword(password: string): Promise<string> {
  const saltedPassword = password + APP_SALT;

  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(saltedPassword, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  const saltedPassword = password + APP_SALT;
  return bcrypt.compare(saltedPassword, hash);
}
