const { Router } = require('express')
const authController = require('./auth.controller')
const Authorization = require('../../common/guard/authorization.guard')
const { RegisterValidation } = require('../../common/middleware/validator')
const { checkRes } = require('../../common/middleware/validate')
const router = Router()
router.post("/send-otp", RegisterValidation(), checkRes, authController.sendOtp)
router.post("/check-otp", RegisterValidation(), checkRes, authController.checkOtp)
// router.post("/check-otp", authController.checkOtp)
router.get("/logout", Authorization, authController.logout)
module.exports = {
    AuthRouter: router
}