import { login, publicUser } from "../../../services/auth.service.js";
import { successResponse, unauthorizedResponse } from "../../../utils/adminResponse.js";

export const loginHandler = async (req, res) => {
  const result = await login(req.validated.body);

  if (!result) {
    return unauthorizedResponse(res, "Invalid username or password");
  }

  return successResponse(res, {
    message: "Login successful",
    data: { accessToken: result.accessToken, user: publicUser(result.user) },
  });
};

export const getMe = async (req, res) =>
  successResponse(res, { message: "Profile fetched", data: publicUser(req.user) });
