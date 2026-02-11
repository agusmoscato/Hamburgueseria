const Joi = require('joi');

const adminLoginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateOrderStatusSchema = Joi.object({
  status: Joi.string().valid('PENDIENTE', 'EN_PREPARACION', 'LISTO_PARA_RETIRAR', 'ENTREGADO').required(),
});

const productUpdateSchema = Joi.object({
  name: Joi.string().min(2).max(120),
  description: Joi.string().allow('', null),
  price: Joi.number().precision(2).min(0),
  isAvailable: Joi.boolean(),
});

module.exports = { adminLoginSchema, updateOrderStatusSchema, productUpdateSchema };
