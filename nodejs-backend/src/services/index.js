const user = require("./user/user.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(user);
    // ~cb-add-configure-service-name~
};
