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
var v23 = null;
var v1 = [];
__L2: while (true) {
    var v11 = (6 == 2);
    console.log(v11);
    var v28 = null;
    var v4 = (v1 < v28);
    if (!v4) {
        break;
    }
    var v14 = (--v1);
    var v6 = 0;
    var v27 = 2;
    var v20 = (v27++);
    while ((v23 = (v20 >> 4))) {
        if (v11) {
            continue __L2;
        }
        else {
            do {
                var v22 = 5;
                v22 -= v1;
            } while (v20);
        }
        var v19 = (v6++);
    }
}
if (v20) {
}
console.log(v1, v6);
var v21 = null;
