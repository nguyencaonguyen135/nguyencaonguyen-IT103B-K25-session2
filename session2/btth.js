let user = prompt("Nhập tên đăng nhập:");
let roleInput = prompt("Nhập vai trò: ");
let balanceInput = prompt("Nhập số dư tài khoản: ");
let statusInput = prompt("Trạng thái thẻ: ");
let overdueInput = prompt("Số ngày quá hạn trả sách: ");

let role = (roleInput || "").toLowerCase().trim();
let balance = Number(balanceInput || 0);
let isActiveCard = (statusInput || "").toLowerCase().trim() === "true";
let overdueDays = Number(overdueInput || 0);

let roleMessage = "";
switch (role) {
    case "admin":
        roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
        break;
    case "student":
        roleMessage = "Chào sinh viên, bạn có thể mượn sách";
        break;
    case "guest":
        roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        roleMessage = "Lỗi: Vai trò không hợp lệ!";
        break;
}

let canBorrow = true;
let denyReasons = [];

if (!user) {
    canBorrow = false;
    denyReasons.push("Tên người dùng trống");
}

if (role !== "student" && role !== "admin") {
    canBorrow = false;
    denyReasons.push("Vai trò không được phép mượn");
}

if (!(balance > 0)) {
    canBorrow = false;
    denyReasons.push("Số dư không đủ");
}

if (!isActiveCard) {
    canBorrow = false;
    denyReasons.push("Thẻ thư viện bị khóa");
}

let borrowResult = "";
if (canBorrow) {
    borrowResult = "ĐƯỢC PHÉP MƯỢN SÁCH";
} else {
    borrowResult = "YÊU CẦU BỊ TỪ CHỐI";
    if (denyReasons.length > 0) {
        borrowResult += ` (${denyReasons.join(", ")})`;
    }
}

let returnStatus = "";
let fine = 0;
let extraWarning = "";

if (overdueDays <= 0) {
    returnStatus = "Cảm ơn bạn đã trả đúng hạn";
    fine = 0;
} else if (overdueDays >= 1 && overdueDays <= 5) {
    returnStatus = `Quá hạn ${overdueDays} ngày`;
    fine = overdueDays * 5000;
} else if (overdueDays >= 6 && overdueDays <= 10) {
    returnStatus = `Quá hạn ${overdueDays} ngày`;
    fine = overdueDays * 10000;
} else {
    returnStatus = `Quá hạn ${overdueDays} ngày`;
    fine = 200000;
    extraWarning = "\n\nTÀI KHOẢN BỊ KHÓA";
}

let userDisplay = (user || "").toUpperCase();

console.log(`\t\t--- HỆ THỐNG MƯỢN TRẢ ---\n\nNgười dùng: ${userDisplay}\n\nQuyền hạn: ${roleMessage}\n\nKết quả mượn: ${borrowResult}\n\nTình trạng trả sách: ${returnStatus}\n\nTiền phạt: ${fine} VNĐ${extraWarning}`);


