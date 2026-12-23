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
var v14 = null;
var v12 = null;
while (((v12 = true) < (v14 = 4))) {
    var v1 = (-Infinity);
    v1 += 4;
    if (v1) {
        continue;
    }
    else {
        if (v1) {
            break;
        }
    }
    var v25 = (--v12);
}
v1 = (-Infinity);
var v2 = v1;
v1 += 4;
v1 = "now a string";
console.log(v1, v2);
var v7 = 0;
while (v14) {
    var v11 = (v7++);
    var v26 = (v14++);
}
console.log(v25, v12);
