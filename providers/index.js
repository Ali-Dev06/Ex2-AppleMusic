const AppleProvider = require("./AppleProvider");
const DeezerProvider = require("./DeezerProvider");

// List of the available providers
module.exports = {
  apple: new AppleProvider(),
  deezer: new DeezerProvider(),
};
