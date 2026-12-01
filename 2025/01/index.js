const fs = require("fs");

let data;
try {
  data = fs.readFileSync("./practice-input.txt", "utf-8");
} catch (err) {
  console.log("Error reading file: ", err);
}

const rotations = data.split("\n").filter(Boolean);

function partOne() {
  let dial = 50;
  let password = 0;
  rotations.forEach((rotation) => {
    const dir = rotation.slice(0, 1);
    const amt = Number(rotation.slice(1));
    if (dir === "L") {
      dial -= amt;
    } else {
      dial += amt;
    }
    dial = dial % 100;
    if (dial === 0) {
      password++;
    }
  });

  return password;
}

function partTwo() {
  let dial = 50;
  let password = 0;
  rotations.forEach((rotation) => {
    const dir = rotation.slice(0, 1);
    const amt = Number(rotation.slice(1));
    if (dir === "L") {
      dial -= amt;
      if (dial > 100 || dial < 0) {
        password++;
      }
    } else {
      dial += amt;
    }
    dial = dial % 100;
    if (dial === 0) {
      password++;
    }
  });

  return password;
}

const part1Password = partOne();
const part2Password = partTwo();
console.log({ part2Password });
