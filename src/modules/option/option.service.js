const autoBind = require("auto-bind");
const { isValidObjectId, Types } = require("mongoose");
const createHttpError = require("http-errors");
const { default: slugify } = require("slugify");
const optionModel = require("./option.model");
const OptionMessage = require("./option.message");
const categoryService = require("../category/category.service");
const { isTrue, isFlase } = require("../../common/utils/functions");
class optionService {
    #model
    #categoryService
    constructor() {
        autoBind(this)
        this.#model = optionModel
        this.#categoryService = categoryService
    }
    async find() {
        // to option ye field be esm category darim ke objectId az collection category hast ama ba populate mitonim be jaye didan id etelaat kamel tari az on dastebandi ro hamzman ba gerftan etelaat option daryaft konim
        const options = await this.#model.find({}, { __v: false }, { sort: { _id: -1 } }).populate([{ path: 'category', select: { name: 1, slug: 1 } }])
        return options
    }
    async findById(id) {
        return await this.checkExistById(id)
    }
    async removeById(id) {
        await this.checkExistById(id)
        return this.#model.deleteOne({ _id: id })
    }
    async findByCategoryId(categoryId) {
        return await this.#model.findOne({ categoryId }, { __v: false }).populate([{ path: 'category', select: { name: 1, slug: 1 } }])

    }
    async findByCategorySlug(slug) {
        const options = await this.#model.aggregate([
            {
                $lookup: {
                    from: 'categories',
                    localField: 'category',
                    foreignField: '_id',
                    as: 'category'
                },

            },
            {
                // arr  ro be obj tabdil kard category:[] ==> category:{}
                $unwind: '$category'
            },
            {
                $addFields: {
                    CategorySlug: '$category.slug',
                    CategoryName: '$category.Name',
                    CategoryIcon: '$category.Icon',
                }
            },
            {
                $project: {
                    category: 0,
                    __v: 0
                }
            },
            {
                $match: {
                    CategorySlug: slug
                }
            }
        ])
        return options
    }
    // Dto : data transfor object
    async create(optionDto) {
        const category = await this.#categoryService.checkExistById(optionDto.category)
        optionDto.category = category._id
        optionDto.key = slugify(optionDto.key, { trim: true, replacement: "_", lower: true })
        await this.alreadyExistByCategory(optionDto.key, category._id)
        if (optionDto?.enum && typeof optionDto.enum === 'string') {
            optionDto.enum = optionDto.enum.split(',')
        } else if (!Array.isArray(optionDto.enum)) optionDto.enum = []
        if (isTrue(optionDto.required)) optionDto.required = true
        if (isFlase(optionDto.required)) optionDto.required = false
        const option = await this.#model.create(optionDto)
        return option
    }
    async update(id, optionDto) {
        const existOption = await this.checkExistById(id)
        if (optionDto.category && isValidObjectId(optionDto.category)) {
            const category = await this.#categoryService.checkExistById(optionDto.category)
            optionDto.category = category._id
        } else {
            delete optionDto.category
        }
        if (optionDto.slug) {
            optionDto.key = slugify(optionDto.key, { trim: true, replacement: "_", lower: true })
            let categoryId = existOption.category
            if (optionDto.category) categoryId = optionDto.category
            await this.alreadyExistByCategory(optionDto.key, categoryId)
        }
        if (optionDto?.enum && typeof optionDto.enum === 'string') {
            optionDto.enum = optionDto.enum.split(',')
        } else if (!Array.isArray(optionDto.enum)) delete optionDto.enum
        if (isTrue(optionDto.required)) optionDto.required = true
        else if (isFlase(optionDto.required)) optionDto.required = false
        else delete optionDto?.required
        return await this.#model.updateOne({ _id: id }, { $set: optionDto })
    }
    async checkExistById(id) {
        const option = await this.#model.findById(id, { __v: 0 })
        if (!option) throw new createHttpError.NotFound(OptionMessage.NoutFound)
        return option
    }
    async alreadyExistByCategory(key, category) {
        const isExist = await this.#model.findOne({ key, category })
        if (isExist) throw new createHttpError.Conflict(OptionMessage.AlreadyExist)
        return null
    }
}
module.exports = new optionService()