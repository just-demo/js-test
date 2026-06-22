const numbers = [1, 2, 3, 4];
const doubled = numbers.map(x => x * 2);

console.log(numbers);
console.log(doubled);

const users = [
    {id: 1, name: 'A'},
    {id: 2, name: 'B'},
    {id: 3, name: 'C'}
];

const users2 = users.map(user => user.id + user.name);
console.log(users2);

const array1 = ['a', 'b', 'c'];
const array2 = array1.map((item, index, array) => item + index + array);
console.log(array2);