const myHelp = (program) => {
  program.on("--help", function () {
    console.log("");
    console.log("  Examples:");
    console.log("");
    console.log("    $ myangcli create my-project");
    console.log("    $ myangcli create my-project --force");
    console.log("");
  });
  program.option("-f --framework <framework>", "设置框架");
};
module.exports = myHelp;
