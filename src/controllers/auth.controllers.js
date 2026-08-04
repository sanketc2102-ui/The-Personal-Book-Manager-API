import "dotenv/config";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import User from "../model/userSchema.js";

const signupUser = async (req, res, next) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, `user with email ${email} already exist`);
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  await user.save({ validateBeforeSave: false });

  const createdUser = await User.findById(user._id).select("-password");

  const accessToken = user.generateAccessToken();

  res
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    })
    .status(201)
    .json(new ApiResponse(201, createdUser, `${name} registered successfully`));
};

const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(400, `user with ${email} does not exist`);
  }

  const isPassCorrect = await user.isCorrectPassword(String(password));

  if (!isPassCorrect) {
    throw new ApiError(401, "incorrect password");
  }

  const accessToken = user.generateAccessToken();

  return res
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    })
    .status(200)
    .json(new ApiResponse(200, {}, "login successfully"));
};

const logoutUser = async (req, res, next) => {
  return res
    .clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    })
    .status(200)
    .json(new ApiResponse(200, {}, "Logout successful"));
};

const getMe = async (req, res, next) => {
  return res
    .status(200)
    .json(new ApiResponse(200, req.user, "User fetched successfully"));
};

export { signupUser, loginUser, logoutUser, getMe };
