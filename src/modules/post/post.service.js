const autoBind = require("auto-bind");
const optionModel = require("../option/option.model");
const postModel = require("./post.model");
const { isValidObjectId, Types } = require("mongoose");
const createHttpError = require("http-errors");
const PostMessage = require("./post.message");
const CategoryModel = require("../category/category.model");

class PostService {
    #model
    #optionModel
    #categoryModel
    constructor() {
        autoBind(this)
        this.#model = postModel
        this.#optionModel = optionModel
        this.#categoryModel = CategoryModel
    }
    async getCategoryOption(categoryId) {
        const options = await this.#optionModel.find({ category: categoryId })
        return options
    }
    async create(dto) {
        return await this.#model.create(dto)
    }
    async find(userId) {
        if (userId && isValidObjectId(userId)) return await this.#model.find({ userId })
        throw new createHttpError.BadRequest(PostMessage.RequestNotValid)
    }
    async findAll(option) {
        let { category, search } = option
        const query = {}
        if (category) {
            const result = await this.#categoryModel.findOne({ slug: category })
            let categories = await this.#categoryModel.find({ parents: result._id }, { _id: 1 })
            categories = categories.map(item => item._id)
            console.log(categories);

            if (result) {
                query['category'] = {
                    $in: [result._id, ...categories]
                }
                console.log(query);

            } else {
                return []
            }
        }
        if (search) {
            search = new RegExp(search, 'ig')
            query['$or'] = [
                { title: search },
                { description: search }
            ]
        }
        const posts = await this.#model.find(query, {}, { sort: { _id: -1 } })
        return posts
    }
    async checkExist(postId) {
        if (!postId || !isValidObjectId(postId)) throw new createHttpError.BadRequest(PostMessage.RequestNotValid)
        const [post] = await this.#model.aggregate([
            {
                $match: {
                    _id: new Types.ObjectId(postId)
                },
            },
            {
                $lookup: {
                    from: "users",
                    localField: "userId",
                    foreignField: '_id',
                    as: 'user'
                }
            },
            {
                $unwind: {
                    path: '$user',
                    preserveNullAndEmptyArrays: true

                }
            },
            {
                $addFields: {
                    userMobile: '$user.mobile'
                }
            },
            {
                $project: {
                    user: 0
                }
            }
        ])
        if (!post) throw new createHttpError.NotFound(PostMessage.NotFound)
        return post
    }
    async remove(postId) {

        await this.checkExist(postId)
        await this.#model.deleteOne({ _id: postId })
    }
}
module.exports = new PostService()