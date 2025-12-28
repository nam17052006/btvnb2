let year = +prompt("Nhập một năm bất kỳ:");

let isLeapYear = false;

if (year % 400 === 0) {
    isLeapYear = true;
} else if (year % 100 === 0) {
    isLeapYear = false;
} else if (year % 4 === 0) {
    isLeapYear = true;
}

if (isLeapYear) {
    console.log(year + " là năm nhuận");
} else {
    console.log(year + " không phải là năm nhuận");
}

