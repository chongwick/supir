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
var v6 = null;
var v8 = null;
var v23 = null;
function class_(v28, ...v29) {
    var v33 = inner();
    return v33;
}
function inner() {
    var v28 = null;
    var v31 = (v28 + v23);
    return v31;
}
var v1 = 0;
__L2: while (((v8 = 4) !== 6)) {
    while (((v6 = 0) < v8)) {
        if (v23) {
            continue __L2;
            v23 = (-2147483648);
            var v12 = class_(2147483647);
            console.log(v12);
            v23 = 10;
            var v37 = [1, 2];
            var v38 = v37.map(class_);
            console.log(v38);
            var v41 = class_(...v37);
            console.log(v41);
        }
        else {
            var v15 = 3;
            v15 = (v1 > v15);
            if (v15) {
                break __L2;
            }
        }
        var v19 = (v6++);
    }
    var v5 = (v1++);
    var v20 = (v1++);
}
console.log(v23, v6);
