const autoBind = require("auto-bind");
const panelService = require("./panel.service");

class PanelController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = panelService;
  }

  async renderPanel(req, res, next) {
    const data = await this.#service.renderPage();

    res.render("./pages/panel/dashboard.ejs", {
      data,
    });
  }
}

module.exports = new PanelController();
