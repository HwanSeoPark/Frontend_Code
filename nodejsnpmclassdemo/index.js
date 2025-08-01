
console.log("hello node.js");

// index.js
const dayjs = require('dayjs');

const now = dayjs();
console.log("🕒 현재 시간:", now.format('YYYY-MM-DD HH:mm:ss'));

// index.js
const figlet = require('figlet');

figlet('Hello NPM!', (err, data) => {
  if (err) {
    console.log('❌ 에러 발생');
    return;
  }
  console.log(data);
});