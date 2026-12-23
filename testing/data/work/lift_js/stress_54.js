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
var v9 = null;
var v6 = null;
var v24 = null;
var v22 = null;
function f() {
    v22 = 5;
    var v27 = (typeof v24 === "function" ? v24 : __missing)();
    return v27;
}
__L2: while ((v9 = ((v6 = 0) < NaN))) {
    do {
        var v31 = 5;
        v31 -= 1;
    } while ((v31 >> 0));
    var v1 = 0;
    var v5 = (++v1);
    while (v9) {
        var v11 = (v6 == 2);
        if (v11) {
            continue __L2;
        }
        var v19 = (v6++);
        v22 = Infinity;
        var v16 = (v1 > 3);
        if (v16) {
            break __L2;
            v24 = () => {
                return v22;
                v31 = 5;
                console.log(2);
            };
        }
        var v29 = f();
        console.log(v19);
    }
    var v20 = (v1++);
}
v1 = 0;
var v4 = (v1 < 6);
console.log(v1, v4);
