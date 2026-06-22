import { createError } from "../utils/create-error.js";

export const checkUser =
  (...ownerUserId) =>
  (req, res, next) => {
    const ownerUser = req.user.id;
    if (!ownerUserId.includes(ownerUser)) {
      createError(403, "Insufficient role to perform this action");
    }
    next();
  };
