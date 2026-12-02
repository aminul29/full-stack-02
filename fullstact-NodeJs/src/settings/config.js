const fs = require("fs");
const path = require("path");
const morgan = require("morgan");
const cors = require("cors");
const { StatusCodes } = require("http-status-codes");
const responseFormatter = require("../middleware/responseFormatter.js");
const tasksRouter = require("../tasks/tasks.router.js");
const authRouter = require("../auth/auth.router.js");
const usersRouter = require("../users/users.router.js");
const expressWinstonLogger = require("../middleware/expressWinston.middleware.js");

function configureApp(app){


    app.use(cors());

    let accessLogStream = fs.createWriteStream(path.join(__dirname, "access.log"), {
      flags: "a",
    });

    app.use(morgan("combined", { stream: accessLogStream })); // log every request
    app.use(responseFormatter); // format response middleware
    app.use(expressWinstonLogger);

    const middleware = (req, res, next) => {
      req.info = { appname: "Tasks Manager", author: "Mhd Aminul" };
      next();
    };

    app.use(middleware);

    // define routes
    app.use("/", tasksRouter);
    app.use("/auth", authRouter);
    app.use("/users", usersRouter);

    app.use((req, res) => {
        res.status(StatusCodes.NOT_FOUND).json(null);
    });

}

// Export the configureApp function
module.exports = configureApp;