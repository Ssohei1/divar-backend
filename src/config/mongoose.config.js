const { default: mongoose } = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()
const DB_URL = process.env.MONGODB_URL
mongoose.connect(DB_URL).then(() => {
    console.log('connected to mongodb');
}).catch(error => {
    console.log(error?.message ?? 'Failde db connection');

})