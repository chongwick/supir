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
var v9 = null;
var v22 = null;
var v1 = 0;
__L2: while ((v1 < 6)) {
    while ((v9 = ((v22 = null) < 4))) {
        var v6 = 0;
        console.log(v1, v6);
        var v21 = null;
        if (v21) {
            continue __L2;
        }
        else {
            var v28 = v22;
            if (v28) {
                break __L2;
            }
        }
        var v19 = (v6++);
    }
    var v5 = (v1--);
    v6 = 0;
    var v20 = (v1++);
}
while ((v9 = (v22 < 4))) {
    v22 += 0;
    v28 = v22;
    var v23 = 0;
    var v29 = (v23++);
}
console.log(v1, v6);
v21 = null;
