"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car5 {
    // color: string; // 클래스 내부에서 사용할 변수 타입을 지정해야 한다.
    // 변수 타입 지정 안할 경우 constructor에 readonly, public을 지정하면 된다.
    constructor(color) {
        this.color = color;
        this.color = color;
    }
    start() {
        console.log('start');
    }
}
const bmw = new Car5('blue');
// 접근제한자
// - public: 클래스 내부와 외부에서 사용 가능
// - private: 클래스 내부에서만 사용 가능
// - protected: 클래스 내부와 상속받은 클래스에서만 사용 가능
class Car6 {
    constructor(color) {
        // public name: string = 'car';
        // private name: string = 'car';
        this.name = 'car';
        this.color = color;
    }
    start() {
        console.log('start');
    }
}
const benz = new Car6('red');
// console.log(benz.name); // private일 경우 밖에서 사용할 수 없다.
class Bmw1 extends Car6 {
    constructor(color) {
        super(color); // 부모 클래스의 변수 상속은 super()를 사용한다.
    }
    showName() {
        console.log(this.name);
    }
}
const bmw2 = new Bmw1('blue');
// console.log(bmw2);
bmw2.showName();
// 추상 클래스: new 키워드를 사용하여 직접적으로 사용할 수 없고, 상속을 통해서만 사용이 가능하다.
class Car7 {
    constructor(color) {
        this.color = color;
    }
    start() {
        console.log('start');
    }
}
// const aaa = new Car7("red"); // Error - 추상클래스 내부의 추상 메서드는 상속 받는 곳에서 기능을 정의한다.
class Bmw3 extends Car7 {
    constructor(color) {
        super(color);
    }
    doSomething() {
        console.log('aaa');
    }
}
const bbb = new Bmw3('black');
console.log(bbb);
bbb.doSomething();
bbb.start();
