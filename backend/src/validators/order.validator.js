const Joi = require('joi');

const orderItemSchema = Joi.object({
  productId: Joi.number().integer().positive().required(),
  quantity: Joi.number().integer().positive().required(),
});

const createOrderSchema = Joi.object({
  branchId: Joi.number().integer().positive().required(),
  notes: Joi.string().max(500).allow('', null),
  items: Joi.array().items(orderItemSchema).min(1).required(),
});

module.exports = { createOrderSchema };
