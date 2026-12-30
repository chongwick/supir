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
var v1 = NaN;
var v2 = 2;
var v3 = () => {
    var v4 = 5;
    v4 += 5;
    v2 = v4;
    return v4;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
function fact_11(v2 = 5) {
    var v16 = null;
    var v15 = (v2 <= 1);
    if (v15) {
        v16 = 1;
    }
    return v16;
}
var v26 = fact_11(6);
var v28 = __assert(v26, 720);
console.log(v9, v1, v28);
console.log(v2);
var v32 = 1;
var v33 = v32;
v32 += 4;
var v21 = (v2 - 1);
var v22 = fact_11(v21);
var v16 = (v2 * v22);
v32 = "now a string";
console.log(v32, v33);
