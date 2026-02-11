const Joi = require('joi');

const updateProfileSchema = Joi.object({
  fullName: Joi.string().min(3).max(120).required(),
  phone: Joi.string().max(30).allow('', null),
  fcmToken: Joi.string().max(4096).allow('', null),
});

module.exports = { updateProfileSchema };
