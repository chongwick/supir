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
var v1 = "world";
async function* work(v41) {
    var v42 = (await v41);
    var v43 = (yield v42);
    var v10 = null;
    var p = v10;
/* c */
;
var v14 = undefined;
    var p = v14;
yield p; await p; return p;
}
var v20 = null;
var v3 = `hello ${v1} x${v20}`;
console.log(v3);
var v41 = null;
var v42 = v41;
var v43 = v42;
switch (v43) {
    case 1:
        break;
        var Base = class Base {
        };
}
