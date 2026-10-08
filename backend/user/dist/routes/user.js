import express from "express";
import { getAllUsers, getUser, loginUser, myProfile, updateUser, verifyOtp } from "../controller/user.js";
import { loginRateLimiter } from "../middleware/ratelimiter.middleware.js";
import { isAuth } from "../middleware/isAuth.js";
const router = express.Router();
router.post("/login", loginRateLimiter, loginUser);
router.post("/verify", verifyOtp);
router.get("/me", isAuth, myProfile);
router.get("/user/all", isAuth, getAllUsers);
router.get("/user/:id", getUser);
router.patch("/updateUser", isAuth, updateUser);
export default router;
//# sourceMappingURL=user.js.map