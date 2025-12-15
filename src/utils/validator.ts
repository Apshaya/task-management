import Joi from 'joi';

export const loginSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  password: Joi.string().min(6).required(),
});

export const createTaskSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().min(0).max(1000).required(),
  status: Joi.string().valid('pending', 'completed').default('pending'),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(200),
  description: Joi.string().min(0).max(1000),
  status: Joi.string().valid('pending', 'completed'),
}).min(1); // At least one field required

export const validateRequest = <T>(schema: Joi.Schema, data: unknown): T => {
  const { error, value } = schema.validate(data, { abortEarly: false });
  
  if (error) {
    const messages = error.details.map((detail) => detail.message).join(', ');
    throw new Error(messages);
  }
  
  return value as T;
};