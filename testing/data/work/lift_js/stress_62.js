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
function fact_1(v10 = 5) {
    var v35 = null;
    var v23 = null;
    v23 = (v25) => {
        var v22 = 0;
        v22 += v25;
        var v28 = (v22 < 5);
        if (v28) {
            var v30 = (typeof v23 === "function" ? v23 : __missing)("builtin");
        }
        return v22;
    };
    var v6 = null;
    var v33 = (6)(2);
    var v5 = (v10 <= v33);
    if (v5) {
        while (((v35 = 0) < 10)) {
            var v34 = (v6 ** v35);
            var v40 = v34;
            var v41 = (v35++);
        }
        v6 = 1;
    }
    else {
        var v11 = (v10 - v10);
        var v12 = fact_1(v11);
        v6 = (v10 % v12);
    }
    return v6;
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
console.log(0);
