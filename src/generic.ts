// generic: 제네릭은 클래스나 함수, 인터페이스를 다양한 타입으로 재사용할 수 있도록 해준다.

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
function getSize<T>(arr: T[]): number {
  return arr.length;
}

const arr1 = [1, 2, 3];
console.log(getSize<number>(arr1));

const arr2 = ['a', 'b', 'c'];
console.log(getSize<string>(arr2));

const arr3 = [{}, {}, { name: 'marshall' }];
console.log(getSize<object>(arr3));

// 인터페이스를 사용한 제네릭
interface Mobile1<T> {
  name: string;
  price: number;
  // any 타입은 어떠한 타입도 허용한다는 의미다. 하지만 모든 타입을 허용하지 않도록 하는 것이 타입스크립트의 취지이다. 여기서는 제네틱으로 처리할 수 있다.
  option: T;
}

const m1: Mobile1<object> = {
  name: 's6',
  price: 1000,
  option: {
    color: 'red',
    coupon: false,
  },
};

// console.log(m1);

const m2: Mobile1<string> = {
  name: 's6',
  price: 1000,
  option: 'good',
};

interface User2 {
  name: string;
  age: number;
}

interface Car10 {
  name: string;
  color: string;
}

interface Book {
  name: string;
  price: number;
}

const user2: User2 = { name: 'a', age: 10 };
const car10: Car10 = { name: 'bmw', color: 'red' };
const book: Book = { name: 'book', price: 3000 };

function showName<T extends { name: string }>(data: T): string {
  return data.name;
}

console.log(showName(user2));
console.log(showName(car10));
console.log(showName(book));
