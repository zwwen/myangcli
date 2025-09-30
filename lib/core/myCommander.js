const myAction = require("./action");
const myCommander = (program) => {
  program
    .command("create <app-name> [other-args...]")
    .alias("c")
    .description("创建项目")
    .action(myAction);
};
module.exports = myCommander;
