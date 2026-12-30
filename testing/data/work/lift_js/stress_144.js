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
var v25 = null;
var v2 = null;
function late(v7, ...v8) {
    while (true) {
        v26 = (typeof v25?.shift === "function" ? v25.shift() : null);
        var v29 = v26;
        if (!v29) {
            break;
        }
        if (v29) {
            console.log(v26);
            var v33 = null;
            v29 = (v33 < 3);
        }
        console.log(v26);
        v33 = null;
    }
    function inner() {
        var v10 = (v7 + v2);
        return v10;
    }
    return 4;
}
var v4 = late(1);
console.log(v4);
v2 = 10;
console.log(4);
var v7 = null;
var v10 = (v7 + v2);
var v20 = late(v10);
console.log(v20);
v25 = [Number.MAX_VALUE, 2, 3];
v26 = null;
