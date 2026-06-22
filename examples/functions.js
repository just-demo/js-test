fun1 = function () {
    return "f1";
}

fun2 = () => {
    return "f2";
}

fun3 = () => "f3";

fun4 = a => "f4 " + a;
fun5 = (a) => "f5 " + a;
fun6 = (a, b) => "f6 " + a + b;

console.log(fun1());
console.log(fun2());
console.log(fun3());
console.log(fun4("a"));
console.log(fun5("a"));
console.log(fun6("a", "b"));