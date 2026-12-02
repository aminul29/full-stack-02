
const { StatusCodes } = require("http-status-codes");
const createUserProvider = require("./providers/createUserProvider.js");

function handleCreateUser(req, res) {
    return createUserProvider(req, res);
}

module.exports = {handleCreateUser};