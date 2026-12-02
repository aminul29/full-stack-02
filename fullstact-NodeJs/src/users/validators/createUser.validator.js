// express validator
const { body } = require('express-validator');

const createUserValidator = [
    // Validate first name according to the schema
    body("firstName", "First name is required and must be a string.").isString().optional().isLength({ max: 100 }).trim(),
    // Validate last name according to the schema
    body("lastName", "Last name is required and must be a string.").isString().notEmpty(),
    // Validate email according to the schema
    body("email", "Email is required and must be a valid email address.").isEmail().notEmpty().trim(),
    // Validate password according to the schema
    body("password", "Password is required and must be at least 8 characters long.").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).isLength({ min: 8 }).notEmpty(),
];

// Export the createUserValidator
module.exports = createUserValidator;