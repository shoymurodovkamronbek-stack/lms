import Joi from "joi"

export const adminSchema = Joi.object({
    fullname : Joi.string().min(3).required(),
    phone : Joi.string().pattern(/^998(9[0123456789]|3[3]|7[1]|8[8])[0-9]{7}$/).required(),
    password : Joi.string().min(6).max(20).required()

})

export const createTeacherSchema = Joi.object({
    fullname : Joi.string().min(3).required(),
    phone : Joi.string().pattern(/^998(9[0123456789]|3[3]|7[1]|8[8])[0-9]{7}$/).required(),
    password : Joi.string().min(6).max(20).required(),
    experiences: Joi.number().positive().required(),
    job: Joi.string(),
    site: Joi.string().uri(),
    description: Joi.string(),
    facebook: Joi.string().uri(),
    telegram: Joi.string().uri(),
    instagram: Joi.string().uri(),
    linkedin: Joi.string().uri(),
    github: Joi.string().uri(),
})