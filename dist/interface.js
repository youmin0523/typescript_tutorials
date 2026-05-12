"use strict";
// interface: interface는 기존 코드를 더 쉽게 만들면서 선언한 것들을 병합하거나 확장하기에 용이하다. 그래서 또한 OOP의 관점에서 생각할 때 가독성이 좋은 코드를 만들 수 있게 된다.
// let user: object;
Object.defineProperty(exports, "__esModule", { value: true });
let user = {
    name: 'marshall',
    age: 20,
    // gender: 'male',
    birthYear: 2001,
};
let myGrade = {
    1: 'a',
    2: 'b',
    3: 'f',
};
const add1 = (num1, num2) => num1 + num2;
// console.log(add1(1, 2));
function add2(num1, num2) {
    return num1 + num2;
}
const adult = (age) => {
    return age > 19;
};
// 클래스 내부에서 인터페이스를 사용할 때 implements 키워드를 사용한다.
class Bmw {
    constructor(c) {
        this.wheels = 4;
        this.color = c;
    }
    start() {
        console.log('start...');
    }
}
const myCar = new Bmw('blue');
// console.log(myCar);
myCar.start();
const benz = {
    door: 5,
    color: 'red',
    wheels: 4,
    start() {
        console.log('start...');
    },
    stop() {
        console.log('stop...');
    },
};
const toyCar = {
    name: '타요',
    price: 1000,
    color: 'red',
    wheels: 4,
    start() {
        console.log('start...');
    },
};
console.log(toyCar);
