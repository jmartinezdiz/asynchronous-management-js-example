const normalizedPath = require("path").join(__dirname, "features");

require("fs").readdirSync(normalizedPath).forEach(function(file) {
  require("./features/" + file);
});
