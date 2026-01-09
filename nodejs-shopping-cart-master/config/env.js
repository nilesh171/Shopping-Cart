const dotenv = require("dotenv");

// getting all ENV variables before starting another processes
dotenv.config();

module.exports = {
  mongoDbUrl: 'mongodb://127.0.0.1:27017/shopping-cart',
  stripeSecretKey: 'secret',
  port: 2000,
};
