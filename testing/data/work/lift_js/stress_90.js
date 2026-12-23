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
    static hello() {
        return "hi";
    }
};
var v32 = "b";
switch (v32) {
    case "b":
        console.log("a");
    case "b":
        var v20 = (new Counter_7(Infinity));
        var v26 = (v20?.["n"]);
        console.log(v26);
        var v41 = null;
        break;
    default:
        console.log("none");
}
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = null;
    static STEP = 8;
    static log = null;
    bump() {
        var v14 = this;
        var v16 = (v14.n += Infinity);
        var v20 = (new Counter_7(Infinity));
        var v26 = (v20?.["n"]);
        console.log(v26);
        var v41 = null;
        return v41;
    }
};
v20 = (new Counter_7(Infinity));
var v21 = (typeof v20?.bump === "function" ? v20.bump() : null);
console.log(v21);
var v23 = (Counter_7?.STEP);
console.log(v23);
v26 = (v20?.["n"]);
console.log(v26);
var v10 = null;
console.log(v10);
var v30 = __instanceof(v20, v41);
console.log(v30);
var v31 = null;
