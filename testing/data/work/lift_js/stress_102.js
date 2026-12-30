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
var v5 = null;
var v30 = null;
var v16 = v30;
v16 **= 5;
var v14 = v16;
var v27 = ["A".repeat(65536), 2, v14, 2147483647];
var v28 = 2147483647;
var v29 = "A".repeat(65536);
var v21 = (typeof v29 === "function" ? v29 : __missing)();
var v13 = 1;
console.log(v21, v13, v14);
var v22 = null;
var v31 = ([v28, v28, ...v22] = v27);
var v4 = [1, v31, 3];
var v15 = () => {
    while (true) {
        v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
        var v8 = v14;
        if (!v8) {
            break;
        }
        if (v8) {
            v8 = (v5 < 3);
            v13 = 1;
            v14 = 2;
            console.log(v21, v13, v14);
            v22 = null;
        }
        console.log(v5);
    }
    v16 = v30;
    v16 **= 5;
    v14 = v16;
    return v16;
};
v5 = null;
