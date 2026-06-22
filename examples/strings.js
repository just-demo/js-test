const a = "a";
const b = `b ${a}`
const c = `
  aaa
  ${1 + 2}
  ccc
`;

console.log(a);
console.log(b);
console.log(c);

// Tagged template
function demo(strings, param1, param2) {
    return strings[0] + param1.toUpperCase() + strings[1] + param2.toUpperCase() + strings[2];
}

const abc = "abc";
const def = "def";
const result = demo`Hello ${abc} and ${def}!`;
console.log(result);