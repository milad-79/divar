const autoBind = require("auto-bind");
const userModel = require("../user/user.model");
const postModel = require("../post/post.model");

class PanelService {
  #userModel;
  #postModel;
  constructor() {
    autoBind(this);
    this.#userModel = userModel;
    this.#postModel = postModel;
  }

  async renderPage() {
    const [countPosts, countUsers] = await Promise.all([
      this.#postModel.countDocuments({}),
      this.#userModel.countDocuments({}),
    ]);

    // تعداد پست برای هر کاربر
    const userWithPostCount = await this.#userModel.aggregate([
      {
        $lookup: {
          from: "posts",
          localField: "_id",
          foreignField: "userId",
          as: "posts",
        },
      },
      {
        $project: {
          _id: 1,
          email: 1,
          count_post: { $size: "$posts" },
        },
      },
    ]);

    // اطلاعات پست‌ها با نام کاربر و دسته‌بندی
    const postWithInfo = await this.#postModel.aggregate([
      // join user
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },

      // join category
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: "$category" },

      {
        $project: {
          _id: 1,
          title: 1,
          user: "$user.email",
          isVeryfiy: 1,
          category: "$category.name",
        },
      },
    ]);

    return {
      countPosts,
      countUsers,
      userWithPostCount,
      postWithInfo,
    };
  }
}

module.exports = new PanelService();
