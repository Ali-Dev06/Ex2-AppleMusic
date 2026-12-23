const providers = require("../providers");

// Returns the chart of 1 provider, or null if the provider does not exist
async function getTopSongs(id = "apple") {
  if (!Object.hasOwn(providers, id)) return null;
  return providers[id].getSongs();
}

module.exports = { getTopSongs };
