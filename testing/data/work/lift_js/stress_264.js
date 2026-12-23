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
var v21 = null;
var v17 = null;
var v1 = 0;
var v2 = "A".repeat(65536);
console.log(6);
var v16 = 0;
for (; (v16 % (v17 = 6)); v16 = (v7 & 2)) {
    v2 = function (v4) {
        if (v16) {
            var v9 = v1(v4);
        }
        var v6 = 5;
        v1 = (v6 + v21);
        return v1;
    };
    console.log(v1);
    var v14 = null;
    var v7 = (v2 || v14);
    console.log(v7);
    v21 = null;
}
console.log(v1);
v14 = null;
