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
};
var v32 = 0;
var v33 = 0;
while ((v33 < 10)) {
    v32 >>>= v33;
    var v38 = v32;
    var v39 = (v33++);
}
var v3 = "hi";
console.log(v3, v38);
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = 0;
    static STEP = 8;
    static log = null;
    async "save!"(v10 = "A".repeat(65536)) {
        var v11 = this;
        var v12 = (v11.delete = v10);
    }
    bump() {
        var v14 = this;
        var v3 = (-2147483648);
        var v16 = (v14.n += v3);
        return v14;
    }
};
var v20 = (new Counter_7(3));
console.log(v3);
var v23 = (Counter_7?.STEP);
console.log(v23);
var v26 = (v20?.["n"]);
console.log(v26);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v30 = __instanceof(v32, Base_1);
console.log(v30);
var v41 = "world";
var v43 = `hello ${v41} x${3}`;
console.log(v43);
