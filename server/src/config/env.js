// The ONLY file that reads process.env. Fails at boot when something required is missing.
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const required = ["NODE_ENV", "PORT", "CLIENT_URL", "MONGO_URI", "JWT_ACCESS_SECRET", "JWT_ACCESS_EXPIRES_IN"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

export const env = {
  nodeEnv: process.env.NODE_ENV,
  isProduction: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT),
  clientUrls: process.env.CLIENT_URL.split(",").map((url) => url.trim()),
  mongoUri: process.env.MONGO_URI,
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN,
  },
  seed: {
    username: process.env.SUPER_ADMIN_USERNAME,
    password: process.env.SUPER_ADMIN_PASSWORD,
  },
};
