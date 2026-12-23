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
var v1 = 1;
var v2 = v1;
var Base_7 = class Base_7 {
};
var Counter_13 = class Counter_13 extends __parent(Base_7) {
    n = 0;
    static STEP = true;
    static log = null;
    static hello() {
        return Infinity;
    }
    constructor(v16 = null) {
        super(...arguments);
        var v17 = this;
        var v18 = (v17.n = v16);
    }
};
var v29 = (Counter_13?.STEP);
v1 = (v29 + true);
v1 = "now a string";
console.log(v1, v2);
var v26 = (new Counter_13(3));
var v27 = (typeof v26?.bump === "function" ? v26.bump() : null);
console.log(v27);
console.log(v29);
console.log(v29);
var v34 = (typeof Base_7?.hello === "function" ? Base_7.hello() : null);
console.log(v34);
console.log(v2);
