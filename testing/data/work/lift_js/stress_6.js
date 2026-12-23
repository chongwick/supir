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
    var v34 = true;
    return v34;
    var v36 = null;
    var v23 = (v25) => {
        var v22 = 0;
        v22 += v25;
        return v22;
    };
    var v33 = v23(2);
    var v5 = (v36 <= v33);
    if (v5) {
        v6 = 1;
    }
    v6 = 2;
    v36 = () => {
        var v37 = v6;
        var v11 = (v3 - NaN);
        var v12 = fact_1(v11);
        v6 = (v5 * v12);
        var v25 = null;
        var v22 = 0;
        v22 += v25;
        var v28 = (v22 < v3);
        if (v28) {
            var v30 = v23(v25);
        }
        v37 += Number.EPSILON;
        var v35 = v37;
        return v37;
    };
    var v42 = (typeof v36 === "function" ? v36 : __missing)();
    console.log(v42, v34, v6);
}
var v36 = fact_1(6);
var v18 = __assert(v36, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
