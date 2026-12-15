module.exports = {
  getIndex: (req, res) => {
    res.render("index.ejs");
  },
  getShowMaps: (req, res) => {
    res.render("showMaps.ejs");
  },
};
