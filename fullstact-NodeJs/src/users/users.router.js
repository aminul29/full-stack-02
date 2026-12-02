const express = require("express");
const usersController = require("./users.controller.js");
// Import the createUserValidator
const createUserValidator = require("./validators/createUser.validator.js");
// import status codes
const { StatusCodes } = require("http-status-codes");
// Import the validationResult function from express-validator
const { validationResult } = require("express-validator");

const usersRouter = express.Router();

usersRouter.post("/create", createUserValidator, (req, res) => {
    // Check for validation errors
    const result = validationResult(req);
    if (result.isEmpty()) {
        return usersController.handleCreateUser(req, res);
    }else {
        res.status(StatusCodes.BAD_REQUEST).json(result.array());
    }
});

module.exports = usersRouter;