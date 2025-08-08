const autoBind = require("auto-bind")
const userModel = require("../user/user.model")
const createHttpError = require("http-errors")
const { randomInt } = require('crypto')
const AuthMessage = require("./auth.Messages")
const jwt = require('jsonwebtoken')
class AuthService {
    #model
    constructor() {
        autoBind(this)
        this.#model = userModel
    }
    async sendOtp(mobile) {
        const user = await this.#model.findOne({ mobile })
        const now = new Date().getTime()
        const otp = {
            code: randomInt(10000, 99999),
            expiresIn: now + (1000 * 60 * 1)
        };
        if (!user) {
            const newUser = await this.#model.create({ mobile, otp })
            return newUser
        }
        if (user.otp && user.otp.expiresIn > now) {
            throw new createHttpError.BadRequest(AuthMessage.OtpCodeNotExpired)
        }
        user.otp = otp;
        await user.save();

        return user;
    }
    async checkOtp(mobile, code) {
        const user = await this.checkExistByMobile(mobile)
        const now = new Date().getTime()
        if (user?.otp?.expiresIn < now) throw new createHttpError.Unauthorized(AuthMessage.OtpCodeExpired)
        if (user?.otp?.code !== code) throw new createHttpError.Unauthorized(AuthMessage.OtpCodeIsIncorrect)
        if (!user.verifiedMobile) {
            user.verifiedMobile = true
        }
        const accessToken = this.signeToken({ mobile, id: user._id })
        user.accessToken = accessToken
        await user.save()

        return accessToken
    }
    async checkExistByMobile(mobile) {
        const user = this.#model.findOne({ mobile })
        if (!user) throw new createHttpError.NotFound(AuthMessage.NotFound)
        return user
    }
    signeToken(payload) {
        return jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '1y' })
    }
}
module.exports = new AuthService()