// Login logic: checks the password and issues a token.
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import { signAccessToken } from "../utils/token.js";

export const login = async ({ username, password }) => {
  const user = await User.findOne({ username }).select("+passwordHash");

  // Same answer for "no such user" and "wrong password" so usernames cannot be guessed.
  if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) {
    return null;
  }

  return { user, accessToken: signAccessToken(user) };
};

export const publicUser = (user) => ({
  id: user._id,
  username: user.username,
  role: user.role,
  permissions: user.permissions,
});
