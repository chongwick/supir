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
var v1 = "b";
var Base_15 = class Base_15 {
    static hello() {
        console.log("b");
        console.log("a");
        return "hi";
    }
};
var Counter_21 = class Counter_21 extends __parent(Base_15) {
    n = 0;
    static STEP = 8;
    static log = null;
    bump() {
        var v28 = this;
        var v30 = (v28.n += 2);
        var v31 = (v28?.n);
        return v31;
    }
};
var v34 = (new Counter_21(3));
var v35 = (typeof v34?.bump === "function" ? v34.bump() : null);
console.log(v35);
var v37 = (Counter_21?.STEP);
console.log(v37);
console.log("hi");
var v42 = (typeof Base_15?.hello === "function" ? Base_15.hello() : null);
console.log(v42);
console.log(2147483647);
var v14 = null;
switch (v14) {
}
var v44 = __instanceof(v34, Base_15);
console.log(v44);
