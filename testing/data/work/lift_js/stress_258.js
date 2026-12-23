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
var v2 = null;
var v23 = null;
function late(v7, ...v8) {
    return v23;
}
function inner() {
    var v10 = (v23 >>> v2);
    return v10;
}
v2 = null;
console.log(v23);
var v5 = null;
v2 = 10;
v23 = 0;
for (; ; v23 += (-2147483648)) {
    var v10 = (v23 >>> v2);
    var v20 = late(v10);
    var v25 = (v20 < 1);
    if (!v25) {
        break;
    }
    console.log(v23);
}
var v12 = inner();
console.log(v12);
v20 = late(v10);
console.log(v20);
v2 = null;
