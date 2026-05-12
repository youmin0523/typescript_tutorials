"use strict";
// 리터럴 타입은 문자, 숫자, 불리언, undefined, null
Object.defineProperty(exports, "__esModule", { value: true });
const userName1 = 'marshall';
let userName2 = 'Tom';
let userName3 = 'Tom';
const user1 = {
    name: 'marshall',
    job: 'developer',
};
function getGift(gift) {
    console.log(gift.color); // color는 두 인터페이스테 공통으로 지정된 같은 타입이기 때문에 접근이 된다. 나머지는 안된다.
    // 접근시키기 위해서는 조건 필터링을 해야 한다.
    if (gift.name === 'car') {
        gift.start();
    }
    else {
        gift.call();
    }
}
getGift({
    name: 'mobile',
    color: 'red',
    call() {
        console.log('call...');
    },
});
const toyCar1 = {
    name: '타요',
    start() {
        console.log('start...');
    },
    color: 'red',
    price: 1000,
};
console.log(toyCar1);
toyCar1.start();
