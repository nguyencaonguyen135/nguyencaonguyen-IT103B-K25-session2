let bookName = prompt("Nhập tên sách: ");
let bookType = prompt("Nhập thể loại sách: ");
let bookStatus = prompt("Nhập tình trạng sách (có sẵn/đã mượn): ");

console.log("Tên sách: " + bookName);
console.log("Thể loại sách: " + bookType);
console.log("Tình trạng sách: " + bookStatus);

if (bookType === "Khoa học" || bookType === "Lịch sử") {
    if (bookStatus === "có sẵn") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
} else if (bookType === "Văn học" || bookType === "Truyện") {
    console.log("Sách này có thể đọc giải trí");
}
