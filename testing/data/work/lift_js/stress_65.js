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
function fact_1(v3 = 5) {
    var v6 = null;
    return v6;
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v3 = null;
var v11 = (v3 - 1);
var v12 = fact_1(v11);
var v6 = (v3 * v12);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
__L23: while (true) {
    var v27 = 0;
    var v40 = (v27++);
    if (!v40) {
        break;
    }
    var v22 = 0;
    var v26 = (v22++);
    while ((v27 < 4)) {
        var v37 = (v22 > v3);
        if (v37) {
            break __L23;
        }
        if (v37) {
            continue __L23;
        }
        var v5 = (v3 <= 1);
        if (v5) {
            v6 = 1;
        }
    }
    var v41 = (v22++);
}
v22 = 0;
console.log(v22, v27);
