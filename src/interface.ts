// interface: interface는 기존 코드를 더 쉽게 만들면서 선언한 것들을 병합하거나 확장하기에 용이하다. 그래서 또한 OOP의 관점에서 생각할 때 가독성이 좋은 코드를 만들 수 있게 된다.
// let user: object;

// let user = {
//   name: 'marshall',
//   age: 20,
// };

// console.log(user.name);

interface User {
  name: string;
  age: number;
  gender?: string;
  readonly birthYear: number;
}

let user: User = {
  name: 'marshall',
  age: 20,
  // gender: 'male',
  birthYear: 2001,
};

// console.log(user.age);

// user.birthYear = 2000;

// console.log(user.birthYear);

// 문자열 리터럴 타입
type Score = 'a' | 'b' | 'c' | 'd' | 'f';

interface Grade {
  // 1: string;
  // 2: string;
  // 3: string;
  [grade: number]: Score;
}

let myGrade: Grade = {
  1: 'a',
  2: 'b',
  3: 'f',
};

// console.log(myGrade);

// 인터페이스로 함수 정의
interface Add {
  (num1: number, num2: number): number; // return이 number 타입으로 한정
}

const add1: Add = (num1, num2) => num1 + num2;

// console.log(add1(1, 2));

function add2(num1: number, num2: number): number {
  return num1 + num2;
}

interface isAdult {
  (age: number): boolean;
}

const adult: isAdult = (age) => {
  return age > 19;
};

// console.log(adult(20));

// class에서 인터페이스 사용
interface Car {
  color: string;
  wheels: number;
  start(): void; // return 값이 없을 때 반환 타입을 void로 지정한다.
}

// 클래스 내부에서 인터페이스를 사용할 때 implements 키워드를 사용한다.
class Bmw implements Car {
  // color = 'red';
  color;
  constructor(c: string) {
    this.color = c;
  }
  wheels = 4;
  start() {
    console.log('start...');
  }
}

const myCar = new Bmw('blue');
// console.log(myCar);
myCar.start();

// 인터페이스 확장: extends

interface Benz extends Car {
  // 기 선언된 Car 인터페이스를 상속받아 필요한 키를 추가한다.
  door: number;
  stop(): void;
}

const benz: Benz = {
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

// console.log(benz);

// 인터페이스를 여러개 확장
interface Toy {
  name: string;
}

interface ToyCar extends Car, Toy {
  price: number;
}

const toyCar: ToyCar = {
  name: '타요',
  price: 1000,
  color: 'red',
  wheels: 4,
  start() {
    console.log('start...');
  },
};

console.log(toyCar);
