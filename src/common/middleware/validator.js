const { body } = require('express-validator')
const RegisterValidation = () => [
    body('mobile').matches(/^09\d{9}$/).withMessage('شماره تلفن باید ۱۱ رقم و با صفر شروع شود')
]
module.exports = {
    RegisterValidation
}
