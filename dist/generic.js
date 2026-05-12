"use strict";
// generic: 제네릭은 클래스나 함수, 인터페이스를 다양한 타입으로 재사용할 수 있도록 해준다.
Object.defineProperty(exports, "__esModule", { value: true });
// 유니언 타입을 사용하면 배열의 다양한 타입을 지정할 수 있다.
// 유니언 타입이 많아지면 코드가 복잡해진다.
// function getSize(arr: number[] | string[] | boolean[] | object[]): number {
//   return arr.length;
// }
// const arr = [1, 2, 3, 4];
// const arr1 = ['a', 'b', 'c'];
// const arr2 = [true, false, true];
// console.log(getSize(arr));
// console.log(getSize(arr1));
// console.log(getSize(arr2));
// 제네릭
// 일반적으로 타입 파라미터(<T>)를 사용한다.
// 함수 정의 후 사용하는 쪽에서 타입을 지정한다.
function getSize(arr) {
    return arr.length;
}
const arr1 = [1, 2, 3];
console.log(getSize(arr1));
const arr2 = ['a', 'b', 'c'];
console.log(getSize(arr2));
const arr3 = [{}, {}, { name: 'marshall' }];
console.log(getSize(arr3));
const m1 = {
    name: 's6',
    price: 1000,
    option: {
        color: 'red',
        coupon: false,
    },
};
// console.log(m1);
const m2 = {
    name: 's6',
    price: 1000,
    option: 'good',
};
const user2 = { name: 'a', age: 10 };
const car10 = { name: 'bmw', color: 'red' };
const book = { name: 'book', price: 3000 };
function showName(data) {
    return data.name;
}
console.log(showName(user2));
console.log(showName(car10));
console.log(showName(book));
