const { join } = require("path");

// Keep Chrome inside the project so it is still there when Render runs the app
module.exports = {
    cacheDirectory: join(__dirname, ".cache", "puppeteer"),
};
