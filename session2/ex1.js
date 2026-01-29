let bookName = prompt("Nhập tên sách: ");
let authorName = prompt("Nhập tên tác giả: ");
let publish = prompt("Nhập năm xuất bản: ");

let year = new Date().getFullYear();

console.log("Tên sách: ", bookName);
console.log("Tên tác giả: ", authorName);
console.log("Năm xuất bản: ", publish);

if (publish == year) {
    console.log("Đây là sách mới!");
} else if (publish >= year-5) {
    console.log("Sách khá mới!");
} else {
    console.log("Sách đã cũ");
}