const fs = require("fs");

const AMOUNT = 100; 
const TYPE = "30d"; 
// Options:
// "1d" = 1 day
// "7d" = 1 week
// "30d" = 1 month
// "life" = lifetime

function generateKey() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let key = "RAQ-";

  for (let group = 0; group < 2; group++) {
    for (let i = 0; i < 4; i++) {
      key += chars[Math.floor(Math.random() * chars.length)];
    }

    if (group === 0) key += "-";
  }

  return key;
}

function getExpiration(type) {
  const now = Date.now();

  if (type === "1d") return now + 1 * 24 * 60 * 60 * 1000;
  if (type === "7d") return now + 7 * 24 * 60 * 60 * 1000;
  if (type === "30d") return now + 30 * 24 * 60 * 60 * 1000;
  if (type === "life") return "LIFETIME";

  throw new Error("Invalid key type");
}

const keys = [];

for (let i = 0; i < AMOUNT; i++) {
  keys.push({
    key: generateKey(),
    type: TYPE,
    expiresAt: getExpiration(TYPE),
    used: false
  });
}

fs.writeFileSync("licenses.json", JSON.stringify(keys, null, 2));

console.log(`Generated ${AMOUNT} ${TYPE} keys`);
console.log("Saved to licenses.json");