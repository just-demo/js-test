class Demo {
    constructor(name) {
        this.name = name;
    }

    test() {
        return 'Test ' + this.name;
    }
}

class Demo2 extends Demo {
    constructor(name, name2) {
        super(name);
        this.name2 = name2;
    }

    test2() {
        return this.test() + ' & ' + this.name2;
    }
}

const demo = new Demo("abc");
const demo2 = new Demo2("abc", "def");
console.log(demo.test());
console.log(demo2.test2());
