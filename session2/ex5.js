let bookName = prompt("Nhập tên sách: ");
let bookStatus = prompt("Nhập tình trạng sách (có sẵn/đã mượn): ");
let publishYear = prompt("Nhập năm xuất bản: ");

console.log("Tên sách: ", bookName);
console.log("Tình trạng sách: ", bookStatus);
console.log("Năm xuất bản: ", publishYear);

let year = new Date().getFullYear();

let publish = Number(publishYear); 

switch (bookStatus) {
    case "có sẵn":
        if (year - publish <= 5) {
            console.log("Sách này mới và có sẵn để mượn");
        } else {
            console.log("Sách này có sẵn nhưng đã lâu năm");
        }
        break;
    case "đã mượn":
        if (year - publish <= 10) {
            console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
        }   else {
            console.log("Sách này đã mượn và khá cũ");
        }
        break;
    default:
        console.log("Tình trạng sách không hợp lệ");
}