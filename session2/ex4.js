let bookName = prompt("Nhập tên sách: ");
let borrowerName = prompt("Nhập tên người mượn: ");
let favouriteLevel = prompt("Mức độ yêu thích (1-5): ");

console.log("Tên sách: ", bookName);
console.log("Tên người mượn: ", borrowerName);
console.log("Mức độ yêu thích: ", favouriteLevel);

let level = parseInt(favouriteLevel);

if (level === 5 || level === 4) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if (level === 3) {
    console.log("Sách này khá ổn, có thể mượn");
} else if (level === 2 || level === 1) {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
} else {
    console.log("Mức độ yêu thích không hợp lệ!");
}