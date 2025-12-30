const { Router } = require("express");
const panelController = require("./panel.controler");

const Authorization = require("../../common/guard/authorization.guard");

const router = Router();

router.get("/panel", Authorization, panelController.renderPanel);

module.exports = {
  PanelRouter: router,
};
