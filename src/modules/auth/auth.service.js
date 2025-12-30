const autoBind = require("auto-bind");
const UserModel = require("../user/user.model");
const createHttpError = require("http-errors");
const { AuthMessage } = require("./auth.messages");
const { randomInt } = require("crypto");

require("dotenv").config();
const jwt = require("jsonwebtoken");
const { transporter } = require("../../config/nodemailer.config");

class AuthService {
  #model;
  constructor() {
    autoBind(this);
    this.#model = UserModel;
  }

  async sendOTP(email) {
    const now = Date.now();
    const otpCode = randomInt(10000, 99999);

    let user = await this.#model.findOne({ email });

    if (!user) {
      user = await this.#model.create({
        email,
        otp: {
          code: otpCode,
          expiresIn: now + 2 * 60 * 1000,
        },
      });
    } else {
      if (user.otp?.expiresIn > now) {
        throw new createHttpError.BadRequest(AuthMessage.OtpCodeNotExpired);
      }

      user.otp = {
        code: otpCode,
        expiresIn: now + 2 * 60 * 1000,
      };
      await user.save();
    }

    return otpCode;
  }

  async ReSnedOtp(email) {
    if (!email) {
      throw new createHttpError.BadRequest(AuthMessage.NotFoundEmail);
    }

    const user = await this.#model.findOne({ email });
    await this.sendOTP(email);
    await this.sendEmail({ email, otp: String(user.otp.code) });
  }

  async sendEmail(data) {
    const { email, otp } = data;
    await transporter.sendMail({
      from: "<divar@ethereal.email>",
      to: email,
      subject: "کد ورود دیوار",
      text: `کد ورود شما: ${otp}`,
    });
  }

  async checkOTP(email, code) {
    const user = await this.checkExistByEmail(email);
    const now = new Date().getTime();

    if (user?.otp?.expiresIn < now)
      throw new createHttpError.Unauthorized(AuthMessage.OtpCodeExpired);
    if (user?.otp?.code !== code)
      throw new createHttpError.Unauthorized(AuthMessage.OtpCodeIsIncorrect);
    if (!user.verifiedEmail) {
      user.verifiedEmail = true;
    }
    const accessToken = this.signToken({ email, id: user._id });
    user.accessToken = accessToken;
    await user.save();
    return accessToken;
  }

  async logout(token) {
    const { id } = jwt.decode(token);
    const user = await this.#model.findById(id);
    user.accessToken = null;
    user.otp = null;
    user.save();
  }

  async checkExistByEmail(email) {
    const user = await this.#model.findOne({ email });
    if (!user) throw new createHttpError.NotFound(AuthMessage.NotFound);
    return user;
  }

  async checkIsExsistEmail(email) {
    const user = await this.#model.findOne({ email });
    if (user) throw new createHttpError.NotFound("");
    return true;
  }

  signToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "1y" });
  }
}

module.exports = new AuthService();
