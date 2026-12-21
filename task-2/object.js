//1 способ
const str1 = "one.two.three.four.five";

const parts1 = str1.split(".");

const result1 = {};
let current1 = result1;

for (const part of parts1) {
  current1[part] = {};
  current1 = current1[part];
}

console.log(result1);

//2 способ

const str2 = "one.two.three.four.five";

const parts2 = str2.split(".");

const result2 = {};
let current2 = result2;

for (let i = 0; i < parts2.length; i++) {
  current2[parts2[i]] = {};
  current2 = current2[parts2[i]];
}

console.log(result2);
