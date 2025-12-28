let yearsOfExperience = +prompt("Nhập số năm kinh nghiệm của nhân viên:");

let classification = "";

if (yearsOfExperience < 1) {
    classification = "Mới vào nghề";
} else if (yearsOfExperience >= 1 && yearsOfExperience <= 3) {
    classification = "Nhân viên có kinh nghiệm";
} else if (yearsOfExperience >= 4 && yearsOfExperience <= 6) {
    classification = "Chuyên viên";
} else if (yearsOfExperience > 6) {
    classification = "Quản lý";
}

console.log("Xếp loại nhân viên: " + classification);

