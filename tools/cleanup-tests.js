const fs = require("fs");

// eslint-disable-next-line powerbi-visuals/non-literal-fs-path
fs.rmSync(".tmp-tests", { recursive: true, force: true });
