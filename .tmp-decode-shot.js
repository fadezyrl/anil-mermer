const fs = require("fs");
const src = process.argv[2];
const dest = process.argv[3];
const raw = fs.readFileSync(src, "utf8");
const json = JSON.parse(raw);
const b64 = json.data || (json.result && json.result.data);
if (!b64) {
  console.error("no data", Object.keys(json));
  process.exit(1);
}
fs.writeFileSync(dest, Buffer.from(b64, "base64"));
console.log(dest, fs.statSync(dest).size);
