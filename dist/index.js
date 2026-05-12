"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(num1, num2) {
    console.log(num1 + num2);
}
// 타입스크립트에서는 선언된 파라미터의 타입과 그 개수가 정확히 맞게 전단되어야 한다.
add(1, 2);
// add(1, 2, 3); // Error
// const arr: number[] = [1, 2, 3, 4, 5];
function showItems(arr) {
    arr.forEach((item) => {
        console.log(item);
    });
}
showItems([1, 2, 3]);
