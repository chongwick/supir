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
var v1 = 1;
console.log(v1, (-0));
var v3 = (v1 > (-0));
if (v3) {
    v1 = 2;
    var v6 = "only here";
}
else if ((v1 < v1)) {
    v1 = 3;
}
else {
    var v14 = 1;
    var v16 = (v14 ** (-5));
    if (v16) {
        v14 = 2;
        var v19 = "only here";
    }
    else {
        v14 = 4;
    }
    v1 = 4;
}
