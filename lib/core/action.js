const inquirer = require("inquirer");
const downLoad = require("./download");
const config = require("../../config");

const myAction = async (name, args) => {
  // 命令行的执行逻辑代码
  //   console.log("创建项目名称: " + name);
  //   console.log("创建项目其它参数: " + args);
  const prompt = inquirer.createPromptModule();
  const { types } = await prompt([
    {
      type: "list",
      name: "types",
      message: "请选择一个项目框架",
      choices: config.types,
      default: "前端",
    },
  ]);
  //   console.log("创建项目名称: " + name);
  //   console.log("创建项目其它参数: " + args);
  //   console.log("选择的项目类型: " + types);
  if (types === "前端") {
    const { frameWork } = await prompt([
      {
        type: "list",
        name: "frameWork",
        message: "请选择一个前端框架",
        choices: config.frontFrameWork,
        default: "Vue3",
      },
    ]);
    // console.log("选择的前端框架: " + frameWork);
    if (frameWork !== "React Native") {
      const { terminal } = await prompt([
        {
          type: "list",
          name: "terminal",
          message: "请选择终端",
          choices: config.terminal,
          default: "pc",
        },
      ]);
      //   console.log("选择的终端: " + terminal);
      const url = config.frameWorkUrl[`${frameWork}-${terminal}`] + "#main";
      //   console.log("下载地址: " + url);
      downLoad(url, name);
    } else {
      const url = config.frameWorkUrl[frameWork] + "#main";
      //   console.log("下载地址: " + url);
      downLoad(url, name);
    }
  } else {
    const { frameWork } = await prompt([
      {
        type: "list",
        name: "frameWork",
        message: "请选择一个后端框架",
        choices: config.nodeFrameWork,
        default: "Express",
      },
    ]);
    console.log("选择的后端框架: " + frameWork);
    const url = config.frameWorkUrl[frameWork] + "#main";
    console.log("下载地址: " + url);
    // downLoad(url, name);
  }
};

module.exports = myAction;
