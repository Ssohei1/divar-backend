const multer = require("multer");
const fs = require('fs')
const path = require('path');
const createHttpError = require("http-errors");
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        fs.mkdirSync(path.join(process.cwd(), 'public', 'upload'), { recursive: true })
        cb(null, 'public/upload')
    },
    filename: (req, file, cb) => {
        const whiteListFormat = ['image/jpg', 'image/png', 'image/jpeg', 'image/webp']
        if (whiteListFormat.includes(file.mimetype)) {
            const format = path.extname(file.originalname)
            const fileName = new Date().getTime().toString() + format
            cb(null, fileName)
        } else {
            cb(new createHttpError.BadRequest('format of picture are wrong!'))
        }
    }
})
const uploadFile = multer({
    storage,
    limits: {
        fieldSize: 5 * 1000 * 1000
    }
})
module.exports = {
    uploadFile
}