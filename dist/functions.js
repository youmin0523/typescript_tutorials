"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// void
function add2(num1, num2) {
    console.log(num1 + num2);
}
// return
function add3(num1, num2) {
    return num1 + num2;
}
// boolean
function isAdult1(age) {
    return age > 19;
}
// optional parameters
function hello(name) {
    return `Hello, ${name || 'world'}`;
}
const result = hello();
// console.log(result);
// optional parameter의 순서
function hello2(name, age) {
    // optional인 age 파라미터가 앞으로 위치하면 안된다. 옵셔널 값이 맨 앞에 와서 작성해도 되고 안해도 된다는 것은 논리적으로도 모순된다.
    if (age !== undefined) {
        return `Hello, ${name}, your age is ${age}`;
    }
    else {
        return `Hello, ${name}`;
    }
}
console.log(hello2('marshall', 20));
// 나머지 매개변수의 타입은 배열
function add4(...nums) {
    return nums.reduce((result, num) => result + num, 0);
}
console.log(add4(1, 2, 3, 4, 5, 6, 7));
function showName() {
    console.log(this.name);
}
const user1 = { name: 'marshall' };
showName.call(user1); // this로 타입이 지정된 파라미터는 call을 사용한다.
const nm = showName.bind(user1); // this는 타입이 지정된 객체를 바인딩하여 저장할 수 있다.
nm();
// 두 개 이상의 파라미터
function showName1(age, gender) {
    console.log(this.name, age, gender);
}
const nm2 = showName1.bind(user1);
nm2(20, 'm');
function join(name, age) {
    if (typeof age === 'number') {
        return { name, age };
    }
    else {
        return '나이는 숫자로 입력해 주세요';
    }
}
const a1 = join('marshall', 20);
const a2 = join('marshall', '20');
console.log(a1);
console.log(a2);
