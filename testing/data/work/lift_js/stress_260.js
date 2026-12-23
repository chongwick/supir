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
var v26 = null;
var v7 = null;
var v1 = 1;
var v2 = v1;
v1 += "A".repeat(65536);
v1 = "now a string";
console.log(v1, v2);
var v32 = 0;
var v23 = 0;
for (; ((v7 = 0) < (v26 = (v23++))); ) {
    var v28 = (v23 % Number.EPSILON);
    if (v28) {
        continue;
    }
    var v8 = (v10) => {
        v7 += v10;
        return v7;
    };
    var v21 = (v32 + v23);
}
console.log(v21);
v32 = null;
var v13 = (v7 < 5);
if (v13) {
    var v10 = null;
    var v15 = v26(v10);
}
