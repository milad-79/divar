const { Router } = require("express");
const authController = require("./auth.controller");
const Authorization = require("../../common/guard/authorization.guard");

const router = Router();

router.post("/send-otp", authController.sendOTP);
router.get("/re-send-otp", authController.ReSnedOtp);
router.post("/check-otp", authController.checkOTP);
router.get("/logout", Authorization, authController.logout);

module.exports = {
  AuthRouter: router,
};
