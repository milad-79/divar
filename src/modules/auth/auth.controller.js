const { HttpStatusCode } = require("axios");
const CookieNames = require("../../common/constant/cookie.enum");
const NodeEnv = require("../../common/constant/env.enum");
const { AuthMessage } = require("./auth.messages");
const authService = require("./auth.service");
const autoBind = require("auto-bind");
class AuthController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = authService;
  }

  async sendOTP(req, res, next) {
    try {
      const { email } = req.body;
      const otp = await this.#service.sendOTP(email);
      this.#service.sendEmail({ email, otp });
      return res.cookie("email", email).json({
        message: AuthMessage.SendOtpSuccessfully,
      });
    } catch (error) {
      next(error);
    }
  }

  async ReSnedOtp(req, res, next) {
    try {
      const email = req.cookies?.email;
      this.#service.ReSnedOtp(email);
      res.redirect("/auth/otp");
    } catch (error) {
      next(error);
    }
  }

  async checkOTP(req, res, next) {
    try {
      const { email, code } = req.body;
      const token = await this.#service.checkOTP(email, code);
      return res
        .cookie(CookieNames.AccessToken, token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === NodeEnv.Production,
        })
        .status(200)
        .json({
          message: AuthMessage.LoginSuccessfully,
        });
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res, next) {
    try {
      const token = req?.cookies?.access_token;
      await this.#service.logout(token);
      res.clearCookie(CookieNames.AccessToken).redirect("/auth/login");
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
