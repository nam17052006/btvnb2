let a = +prompt("Mời bạn nhập vào số a");
let b = +prompt("Mời bạn nhập vào số b");
let operation = prompt("Mời bạn nhập vào các phép tính (+, -, *, /)");

let result;
let operatorSymbol;
let isValid = true;

switch (operation) {
    case "+":
        result = a + b;
        operatorSymbol = "+";
        break;
    case "-":
        result = a - b;
        operatorSymbol = "-";
        break;
    case "*":
        result = a * b;
        operatorSymbol = "*";
        break;
    case "/":
        if (b === 0) {
            alert("Không thể chia cho 0!");
            isValid = false;
        } else {
            result = a / b;
            operatorSymbol = "/";
        }
        break;
    default:
        alert("Phép tính không hợp lệ!");
        isValid = false;
        break;
}

if (isValid) {
    alert("Kết quả của phép tính trên: " + a + " " + operatorSymbol + " " + b + " = " + result);
}

