const autoBind = require("auto-bind")
const authService = require("./auth.service")
const AuthMessage = require("./auth.Messages")
const NodeEnv = require("../../common/constant/node.env")
const cookieNames = require("../../common/constant/cookie.enum")

class authController {
    #service
    constructor() {
        autoBind(this)
        this.#service = authService
    }
    async sendOtp(req, res, next) {
        try {
            const { mobile } = req.body
            await this.#service.sendOtp(mobile)
            return res.json({
                message: AuthMessage.SendOtpSuccessfully
            })
        } catch (error) {
            next(error)
        }
    }
    async checkOtp(req, res, next) {
        try {
            const { mobile, code } = req.body
            const token = await this.#service.checkOtp(mobile, code)
            return res.cookie(cookieNames.accessToken, token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === NodeEnv.Production

            }).status(200).json({
                message: AuthMessage.LoginSuccessfully,
                access_token: token
            })
        } catch (error) {
            next(error)
        }
    }
    logout(req, res, next) {
        try {
            res.clearCookie(cookieNames.accessToken).status(200).json({
                message: AuthMessage.LogoutSuccessfully
            })

        } catch (error) {
            next(error)
        }
    }
}
module.exports = new authController()