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
function fact_11(v13 = 5) {
    var v15 = null;
    var v21 = fact_11("builtin");
    v15 = (v13 * v21);
    return v15;
    var v43 = 0;
    var v44 = null;
    var v54 = v44(2);
    console.log(v54);
    console.log(v43);
    v44 = (v46) => {
        v15 = (v43 >>> v46);
        var v49 = (v15 < 5);
        if (v49) {
            var v3 = () => {
                var v1 = 1;
                var v4 = v1;
                v4 = (v49 + 5);
                var v2 = v4;
                return v4;
            };
            var v9 = (typeof v3 === "function" ? v3 : __missing)();
            var v51 = v9(v46);
        }
        return v15;
        if (2) {
            v15 = 1;
        }
    };
}
var v1 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    var v46 = null;
    var v43 = 0;
    var v15 = (v43 >>> v46);
    var v49 = (v15 < 5);
    v4 = (v49 + 5);
    v2 = v4;
    return v4;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v9);
var v25 = fact_11(6);
var v27 = __assert(v25, 720);
var v29 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v29);
