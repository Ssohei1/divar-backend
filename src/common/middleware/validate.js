const { HttpStatusCode } = require("axios");
const { validationResult } = require("express-validator")

const checkRes = (req, res, next) => {
    const error = validationResult(req)
    let obj = {}
    error?.errors?.forEach(err => {
        obj[err.path] = err.msg
    });
    if (!error.isEmpty() && Object.keys([obj]).length > 0) {
        return res.status(HttpStatusCode.BadRequest).send({
            error: obj
        })
    }
    next()
}
module.exports = {
    checkRes
}