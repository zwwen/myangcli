const download = require("download-git-repo");
const ora = require("ora");
const chalk = require("chalk");
const downLoad = (url, name) => {
  console.log(url, name);
  const spinner = ora().start();
  spinner.color = "yellow";
  spinner.text = "正在下载中...";
  download(url, name, { clone: true }, (err) => {
    if (err) {
      spinner.fail("项目下载失败");
    } else {
      spinner.succeed("项目下载成功");
      console.log(chalk.green.bold("Done. Now run:"));
      console.log(chalk.blue.bold(`   cd ${name}`));
      console.log(chalk.blue.bold("   npm install"));
      console.log(chalk.blue.bold("   npm run dev"));
    }
  });
};
module.exports = downLoad;
