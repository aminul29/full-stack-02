const User = require("../user.schema.js");
// import matchedData, StatusCodes, and errorLogger
const { matchedData } = require("express-validator");
const { StatusCodes } = require("http-status-codes");
const errorLogger = require("../../helpers/errorLogger.helper.js");

// import bcrypt for password hashing
const bcrypt = require("bcrypt");


async function createUserProvider(req, res){

    const validatedData = matchedData(req);

    try{
        // Hash the password before saving the user
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(validatedData.password, salt);


        const user = new User({
            firstName: validatedData.firstName,
            lastName: validatedData.lastName,
            email: validatedData.email,
            password: hashedPassword
        });
        await user.save();
        delete user.password;
        return res.status(StatusCodes.CREATED).json(user);
    } catch (error) {
        errorLogger("Error occurred while creating a new user.", req, error);
        return res.status(StatusCodes.GATEWAY_TIMEOUT).json({ error: "Failed to create user." });
    }
}

module.exports = createUserProvider;