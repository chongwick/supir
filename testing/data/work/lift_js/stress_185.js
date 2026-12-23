if (typeof console === "undefined") {
    globalThis.console = { log: typeof print === "function" ? print : function () {} };
}
function __assert(actual, expected) {
    try {
        if (arguments.length < 2) {
            return !!actual;
        }
        return Object.is(actual, expected) || actual == expected;
    } catch (error) {
        return false;
    }
}
function __instanceof(value, cls) {
    try {
        return typeof cls === "function" && value instanceof cls;
    } catch (error) {
        return false;
    }
}
function __clone(value) {
    try {
        if (Array.isArray(value)) {
            return value.slice();
        }
        if (value instanceof Map || value instanceof Set) {
            return new value.constructor(value);
        }
        if (typeof value === "object" && value !== null) {
            return Object.assign(Object.create(Object.getPrototypeOf(value)), value);
        }
    } catch (error) {
        return value;
    }
    return value;
}
function __missing() {
    return null;
}
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var Base_1 = class Base_1 {
    static hello() {
        return "hi";
    }
};
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v21 = 1) {
        super(...arguments);
        var v11 = this;
        var v12 = (v11.n = v21);
    }
};
var v62 = 1;
var v63 = 2;
var v64 = () => {
    var v65 = v62;
    v65 += 5;
    v63 = v65;
    var v40 = ({"a": 1, "": 2});
    var v52 = (((v40 ??= [])["c"] ??= {})["b"] = 7);
    return v52;
};
var v70 = (typeof v64 === "function" ? v64 : __missing)();
console.log(v70, v62, v63);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
var v20 = (new Counter_7(v28));
var v21 = v20.bump();
console.log(v21);
var v23 = ((5)?.STEP);
console.log(v23);
var v26 = (v20?.["n"]);
__write(v26);
console.log(v28);
var v30 = __instanceof(v20, Base_1);
console.log(v30);
