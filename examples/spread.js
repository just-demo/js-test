const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr12 = [...arr1, ...arr2];
console.log(arr12);


const numbers = [1, 2, 3, 4, 5, 6];

const [num1, num2, ...numRest] = numbers;
console.log(num1);
console.log(num2);
console.log(numRest);

const obj1 = {
    a: 'A',
    b: 'B',
    c: 'C1',
}

const obj2 = {
    c: 'C2',
    d: 'D',
    e: 'E',
}

const obj12 = {...obj1, ...obj2}
console.log(obj12);