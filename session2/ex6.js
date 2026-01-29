let bookName = prompt("Nhập tên sách: ");
let borrowerName = prompt("Nhập tên người mượn: ");
let bookStatus = prompt("Nhập tình trạng sách (có sẵn/đã mượn/không có sẵn): ");
let borrowDays = prompt("Nhập số ngày mượn: ");
let libraryCard = prompt("Bạn có thẻ thư viện không? (có/không): ");

console.log("Tên sách: ", bookName);
console.log("Tên người mượn: ", borrowerName);
console.log("Tình trạng sách: ", bookStatus);
console.log("Số ngày mượn: ", borrowDays);
console.log("Có thẻ thư viện: ", libraryCard);

let days = parseInt(borrowDays);
let hasLibraryCard = libraryCard === "có";

if (bookStatus === "có sẵn") {
    if (hasLibraryCard) {
        console.log("Chúc mừng, bạn có thể mượn sách này");
    } else {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
} else if (bookStatus === "đã mượn") {
    if (days < 30) {
        if (hasLibraryCard) {
            console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
        } else {
            console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
        }
    }
} else if (bookStatus === "không có sẵn") {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
} else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}