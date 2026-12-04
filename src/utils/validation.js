import Joi from "joi"

export const adminSchema = Joi.object({
    fullname : Joi.string().min(3).required(),
    phone : Joi.string().pattern(/^998(9[0123456789]|3[3]|7[1]|8[8])[0-9]{7}$/).required(),
    password : Joi.string().min(6).max(20).required()

})