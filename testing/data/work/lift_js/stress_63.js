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
var v34 = null;
function f() {
    v34 = 5;
    var v36 = () => {
        return v34;
    };
    var v39 = v36();
    return v39;
}
var v1 = 0;
console.log(v1);
v34 = 0;
var v3 = 0;
for (; (v3 < 20); (v3++)) {
    var v8 = (v3 % 2);
    if (v8) {
        continue;
    }
    v1 += v3;
}
var v41 = f();
console.log(v34);
