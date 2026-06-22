const items = ['a', 'b', 'c'];

const [item1, item2, item3] = items;
const [item1a, , item3a] = items;

console.log(item1);
console.log(item2);
console.log(item3);

console.log(item1a);
console.log(item3a);

const person = {
    firstName: "First",
    lastName: "Last",
    age: 30
};

// Extract values, the order does not matter
const {firstName, age, lastName} = person;
console.log(firstName);
console.log(lastName);
console.log(age);

// Partial extract + different target variable name
const {lastName: lastName2} = person;
console.log(lastName2);

// Default value for missing property
const {age: age2, country = "USA"} = person;
console.log(age2);
console.log(country);

const person2 = {
    name: "Name",
    cloth: {
        color: 'Red',
        size: 'XL',
    }
};

// Nested fields
const {name, cloth: {color, size}} = person2;
console.log(name);
console.log(color);
console.log(size);
