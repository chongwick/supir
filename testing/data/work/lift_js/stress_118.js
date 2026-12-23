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
var v7 = (-2147483648);
console.log(v7);
var v16 = null;
var v9 = 0;
for (; ; v16 = (v9 + 2)) {
    console.log(v9);
    var v10 = null;
    var v18 = (v9 < v10);
    if (!v18) {
        break;
    }
    console.log(v16);
    v7 = null;
}
var v1 = "b";
console.log(v9);
v10 = null;
console.log("none");
switch (v1) {
}
