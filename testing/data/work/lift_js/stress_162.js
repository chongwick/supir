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
function __missing() {
    return null;
}
var v19 = null;
var v29 = null;
var v21 = null;
var v16 = null;
var v1 = 1;
var v2 = true;
__L12: while ((v21 = ((v16 = 0) == 2))) {
    var v3 = () => {
        var v26 = (v2 << 3);
        if (v26) {
        }
        var v4 = v1;
        v4 += v29;
        v2 = v1;
        return v4;
    };
    var v15 = (v2++);
    while ((v19 = (v16 < 4))) {
        if (v21) {
            continue __L12;
        }
        v29 = (v16++);
    }
    var v9 = (typeof v3 === "function" ? v3 : __missing)();
    var v30 = (++v9);
}
v9 = (typeof v3 === "function" ? v3 : __missing)();
var v4 = v1;
console.log(v9, v1, v4);
var v11 = 0;
v19 = (v16 < 4);
console.log(v11, v19);
