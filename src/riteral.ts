// 리터럴 타입은 문자, 숫자, 불리언, undefined, null

const userName1 = 'marshall';
let userName2 = 'Tom';
let userName3: string | number = 'Tom';

type Job = 'police' | 'developer' | 'designer';

interface User4 {
  name: string;
  job: Job;
}

const user1: User4 = {
  name: 'marshall',
  job: 'developer',
};

// console.log(user1.name);

interface HighSchoolStudent {
  name: string;
  grade: 1 | 2 | 3; // | 표시로 값을 제한하는 것을 유니언 타입이라 한다.
}

// 유니언 타입으로 인터페이스 합치기
interface Car1 {
  name: 'car';
  color: string;
  start(): void;
}

interface Mobile {
  name: 'mobile';
  color: string;
  call(): void;
}

function getGift(gift: Car1 | Mobile) {
  console.log(gift.color); // color는 두 인터페이스테 공통으로 지정된 같은 타입이기 때문에 접근이 된다. 나머지는 안된다.
  // 접근시키기 위해서는 조건 필터링을 해야 한다.
  if (gift.name === 'car') {
    gift.start();
  } else {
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

// 교차 타입: 여러 타입을 합쳐서 사용한다. &

interface Car2 {
  name: string;
  start(): void;
}

interface Toy {
  name: string;
  color: string;
  price: number;
}

const toyCar1: Car2 & Toy = {
  name: '타요',
  start() {
    console.log('start...');
  },
  color: 'red',
  price: 1000,
};

console.log(toyCar1);
toyCar1.start();
