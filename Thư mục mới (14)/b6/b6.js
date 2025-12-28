let a = +prompt("Nhập độ dài cạnh thứ nhất:");
let b = +prompt("Nhập độ dài cạnh thứ hai:");
let c = +prompt("Nhập độ dài cạnh thứ ba:");

if (a <= 0 || b <= 0 || c <= 0) {
    console.log("Độ dài các cạnh phải lớn hơn 0!");
} else if (a + b <= c || a + c <= b || b + c <= a) {
    console.log("Ba cạnh không tạo thành tam giác hợp lệ!");
} else {
    let triangleType = "";
    
    if (a === b && b === c) {
        triangleType = "Tam giác đều";
    }
    else if (a * a + b * b === c * c || a * a + c * c === b * b || b * b + c * c === a * a) {
        triangleType = "Tam giác vuông";
    }
    else if (a === b || a === c || b === c) {
        triangleType = "Tam giác cân";
    }
    else {
        triangleType = "Tam giác thường";
    }
    
    console.log("Ba cạnh tạo thành tam giác hợp lệ!");
    console.log("Loại tam giác: " + triangleType);
}

