// credit: veyzzdev
const fs = require("node:fs");
const path = require("node:path");

module.exports = function openStore(name) {
  const file = path.join(process.cwd(), "data", `${name}.json`);
  const rows = new Map(fs.existsSync(file) ? Object.entries(JSON.parse(fs.readFileSync(file, "utf8"))) : []);
  return {
    rows,
    save() {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(`${file}.tmp`, JSON.stringify(Object.fromEntries(rows), null, 2));
      fs.renameSync(`${file}.tmp`, file);
    },
  };
};
