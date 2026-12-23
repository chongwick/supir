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
var v11 = null;
var v9 = null;
var v21 = null;
var v18 = null;
var v1 = 5;
console.log(v1);
while ((v21 = ((v18 = 0) < 10))) {
    do {
        while (((v9 = 0) < (v11 = 10))) {
            var v8 = 0;
            v8 += v9;
            var v14 = v11;
            var v15 = (v9++);
        }
        v1 -= 1;
    } while ((v1 && v21));
    var v17 = 0;
    v17 += v15;
    var v23 = v17;
    var v24 = (v18++);
}
v8 = 0;
v9 = 0;
console.log(v8, v14);
