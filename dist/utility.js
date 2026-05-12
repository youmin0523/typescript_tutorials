"use strict";
// TypeScript에서 유틸리티 타입은 TypeScript에서 제공하는 여러 전역 유틸리티 타입으로, 일반적인 타입 변환을 쉽게 하기 위해 사용할 수 있다. 유틸리티 타입은 이미 정의해 놓은 타입을 변환할 때 유용하게 쓰이며, 간결한 문법으로 새로운 타입을 정의할 수 있다.
Object.defineProperty(exports, "__esModule", { value: true });
const uk = 'id'; // 값으로 지정할 수 있는 키는 id, name, age, gender 네 가지 뿐이다.
// Partial<T>
// let admin: User11 = {
let admin = {
    // 모든 프로퍼티를 옵셔널로 지정한다.
    id: 1,
    name: 'a',
};
let admin2 = {
    // 모든 프로퍼티를 필수로 지정한다.
    id: 1,
    name: 'marshall',
    age: 20,
};
// Readonly<T>
let admin3 = {
    // 읽기 전용
    id: 1,
    name: 'marshall',
};
console.log(admin3.id);
const score = {
    1: 'A',
    2: 'B',
    3: 'D',
    4: 'C',
};
