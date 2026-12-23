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
var v1 = 0;
__L2: while ((v1 < 6)) {
    var v5 = (v1++);
    var v6 = 0;
    while ((v6 < 4)) {
        var v11 = (v6 == 2);
        if (v11) {
            continue __L2;
        }
        else {
            var v16 = (v1 > 3);
            if (v16) {
                break __L2;
            }
        }
        var v19 = (v6++);
    }
    var v20 = (v1++);
}
console.log(v1, v6);
