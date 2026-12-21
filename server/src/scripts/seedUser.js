// Creates the first super admin from SUPER_ADMIN_USERNAME / SUPER_ADMIN_PASSWORD. Run: npm run seed
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import { env } from "../config/env.js";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const run = async () => {
  const { username, password } = env.seed;

  if (!username || !password || password.length < 6) {
    throw new Error("Set SUPER_ADMIN_USERNAME and SUPER_ADMIN_PASSWORD (min 6 characters) in .env");
  }

  await connectDB();

  const exists = await User.findOne({ username: username.toLowerCase() });

  if (exists) {
    console.log(`User "${username}" already exists`);
  } else {
    await User.create({
      username,
      passwordHash: await bcrypt.hash(password, 12),
      role: "super_admin",
      permissions: ["*"],
    });
    console.log(`Super admin "${username}" created`);
  }

  await mongoose.disconnect();
};

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
