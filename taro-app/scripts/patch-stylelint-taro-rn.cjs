const fs = require("fs");
const path = require("path");

const utilsDir = path.resolve(__dirname, "../node_modules/stylelint/lib/utils");
const jsFile = path.join(utilsDir, "declarationValueIndex.js");
const cjsFile = path.join(utilsDir, "declarationValueIndex.cjs");

if (fs.existsSync(jsFile) && !fs.existsSync(cjsFile)) {
  fs.copyFileSync(jsFile, cjsFile);
  console.log("Patched stylelint declarationValueIndex.cjs compatibility file.");
}
