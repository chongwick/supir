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
var v16 = null;
var v36 = 0;
switch (v36) {
    case "a":
        var v5 = false;
        console.log(v5);
        function fact_15(v17 = 2147483647) {
            var v20 = null;
            var v25 = (v17 - (-2147483648));
            var v26 = fact_15(v25);
            v20 = (v17 * v26);
            return v20;
        }
        var v38 = 0;
        var v43 = (v38 % 2);
        var v30 = fact_15(v43);
        var v32 = __assert(v30, 720);
        var v34 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v34);
    default:
        console.log("b");
        break;
        v36 = 0;
        v38 = 0;
        for (; (v16 = 2147483647); (v38++)) {
            v43 = (v38 % 2);
            if (v43) {
                continue;
            }
            v36 += v38;
        }
        console.log(v36);
        var v19 = (v5 <= 1);
        if (v19) {
            var v20 = 1;
        }
        console.log("none");
}
var v1 = "b";
