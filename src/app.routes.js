const { Router } = require("express");
const { AuthRouter } = require("./modules/auth/auth.routes");
const { UserRouter } = require("./modules/user/user.routes");
const { CategoryRouter } = require("./modules/category/category.routes");
const { OptionRoutes } = require("./modules/option/option.routes");
const { PostRouter } = require("./modules/post/post.routes");
const Authorization = require("./common/guard/authorization.guard");
const postController = require("./modules/post/post.controller");
const { PanelRouter } = require("./modules/panel/panel.route");
const mainRouter = Router();
mainRouter.use("/auth", AuthRouter);
mainRouter.use("/user", UserRouter);
mainRouter.use("/category", CategoryRouter);
mainRouter.use("/option", OptionRoutes);
mainRouter.use("/post", PostRouter);
mainRouter.get("/", postController.postList);
// mainRouter.get("/:id", (req, res) => {
//     res.locals.layout = "./layouts/website/main.ejs";
//     res.render("./pages/home/index.ejs");
// });

mainRouter.get("/panel", PanelRouter);
mainRouter.get("/auth/login", (req, res) => {
  res.locals.layout = "./layouts/auth/main.ejs";
  res.render("./pages/auth/login.ejs");
});

mainRouter.get("/auth/otp", (req, res) => {
  res.locals.layout = "./layouts/auth/main.ejs";
  res.render("./pages/auth/otp-code.ejs");
});

mainRouter.get("*", (req, res) => {
  res.render("./pages/notFound.ejs");
});

module.exports = mainRouter;
