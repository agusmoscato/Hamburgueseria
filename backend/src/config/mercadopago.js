const { MercadoPagoConfig, Preference, Payment } = require('mercadopago');
const { env } = require('./env');

const mpClient = new MercadoPagoConfig({ accessToken: env.MP_ACCESS_TOKEN });

module.exports = {
  mpClient,
  preferenceClient: new Preference(mpClient),
  paymentClient: new Payment(mpClient),
};
