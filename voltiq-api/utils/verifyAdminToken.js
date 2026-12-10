import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const UNAUTHORIZED_RESPONSE = { errors: "Not authorised" };

export const verifyAdminToken = async (req, res, next) => {
  const token = req.cookies.accesstoken;

  if (!token) {
    return res.status(401).json(UNAUTHORIZED_RESPONSE);
  }

  let user;

  try {
    user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json(UNAUTHORIZED_RESPONSE);
  }

  try {
    const account = await User.findById(user._id);

    if (!account || account.role !== "admin") {
      return res.status(403).json(UNAUTHORIZED_RESPONSE);
    }

    req.user = user;
    req.userId = user._id;

    return next();
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};
