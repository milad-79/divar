const autoBind = require("auto-bind");
const OptionModel = require("../option/option.model");
const { isValidObjectId, Types } = require("mongoose");
const createHttpError = require("http-errors");
const PostModel = require("./post.model");
const { PostMessage } = require("./post.message");
const CategoryModel = require("../category/category.model");

class PostService {
  #model;
  #optionModel;
  #categoryModel;
  constructor() {
    autoBind(this);
    this.#model = PostModel;
    this.#optionModel = OptionModel;
    this.#categoryModel = CategoryModel;
  }

  async getCategoryOptions(categoryId) {
    const options = await this.#optionModel.find({ category: categoryId });
    return options;
  }
  async create(dto) {
    return await this.#model.create(dto);
  }
  async find(userId) {
    if (userId && isValidObjectId(userId))
      return await this.#model.find({ userId });
    throw new createHttpError.BadRequest(PostMessage.RequestNotValid);
  }
  async findAll(options) {
    let { slug, search } = options;
    const query = { isVeryfiy: true };

    if (slug) {
      const result = await this.#categoryModel.findOne({ slug: slug });

      if (!result) return [];

      // Use _id instead of id
      let categories = await this.#categoryModel.find(
        { parents: result._id },
        { _id: 1 }
      );

      const categoryIds = categories.map((item) => item._id);

      query["category"] = { $in: [result._id, ...categoryIds] };
    }

    if (search) {
      const regex = new RegExp(search, "ig");
      query["$or"] = [{ title: regex }, { description: regex }];
    }

    const posts = await this.#model.find(query, {}, { sort: { _id: -1 } });
    return posts;
  }

  async veryfyPost(id) {
    await this.checkExist(id);
    const post = await this.#model.findById(id);
    post.isVeryfiy = true;
    post.save();
    return post.id;
  }

  async checkExist(postId) {
    if (!postId || !isValidObjectId(postId))
      throw new createHttpError.BadRequest(PostMessage.RequestNotValid);
    const [post] = await this.#model.aggregate([
      { $match: { _id: new Types.ObjectId(postId) } },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: {
          path: "$user",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $addFields: {
          userMobile: "$user.mobile",
        },
      },
      {
        $project: {
          user: 0,
        },
      },
    ]);
    if (!post) throw new createHttpError.NotFound(PostMessage.NotFound);
    return post;
  }
  async remove(postId) {
    await this.checkExist(postId);
    await this.#model.deleteOne({ _id: postId });
  }
}
module.exports = new PostService();
