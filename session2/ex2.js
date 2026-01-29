let quantity = prompt("Nhập Số lượng sách trong thư viện: ");

console.log("Số lượng sách có trong thư viện là: ", quantity);

if (quantity < 10) {
    console.log("Thư viện có ít sách");
} else if (quantity >= 10 && quantity <= 20) {
    console.log("Thư viện có số lượng sách vừa đủ");
} else {
    console.log("Thư viện có nhiều sách");
}
