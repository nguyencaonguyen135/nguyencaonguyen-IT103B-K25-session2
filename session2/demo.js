let fullName = "Nguyen Cao Nguyen";
let birthDay = 14;

let last3Chars = fullName.trim().slice(-3).toUpperCase();
let currentMonth = String(new Date().getMonth() + 1).padStart(2, "0");
let birthDayStr = String(birthDay).padStart(2, "0");

let code = `${last3Chars}${currentMonth}${birthDayStr}`;
console.log(code);

