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
    var v23 = null;
    var v34 = 4;
    var v6 = null;
    v23 = async function (v25) {
        var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v20);
        var v21 = null;
        var v22 = false;
        v22 += v21;
        var v28 = (v6 < 5);
        if (v28) {
            var v30 = v23(v23);
        }
        return v22;
    };
    var v33 = v23(2);
    var v5 = (fact_1 <= v33);
    if (v5) {
        v6 = 1;
    }
    return v6;
    v34 = 1;
    var v39 = "only here";
    console.log(v34, v39);
}
var v16 = fact_1(6);
var v3 = null;
var v11 = (v3 - 1);
var v12 = fact_1(v11);
var v6 = (v3 * v12);
if (Infinity) {
    var v34 = 3;
    v34 = 2;
    var v39 = "only here";
}
var v18 = __assert(v16, Infinity);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v21 = null;
