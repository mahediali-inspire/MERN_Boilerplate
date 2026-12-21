// Signing and checking of access tokens.
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

export const signAccessToken = (user) =>
  jwt.sign({ sub: String(user._id) }, env.jwt.accessSecret, { expiresIn: env.jwt.accessExpiresIn });

export const verifyAccessToken = (token) => jwt.verify(token, env.jwt.accessSecret);
