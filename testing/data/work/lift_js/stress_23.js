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
var v16 = null;
var v1 = 1;
var v2 = v1;
var Point_60 = class Point_60 {
};
__L17: while (((v16 = 0) < 6)) {
    var v20 = (v16++);
    var v21 = 0;
    while ((v21 < 4)) {
        var v26 = (v21 == 2);
        if (v26) {
            continue __L17;
        }
        else {
            var v31 = (v16 > 3);
            if (v31) {
                break __L17;
            }
        }
        var v34 = (v21++);
    }
    var v35 = (v16++);
}
v1 += 4;
v1 = "now a string";
console.log(v1, v2);
