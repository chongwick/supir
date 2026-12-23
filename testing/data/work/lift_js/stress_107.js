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
    var v11 = null;
    var v22 = null;
    var v6 = null;
    var v46 = [2147483647, 1, 2];
    var v5 = (v46 <= 1);
    if (v5) {
        var v27 = 0;
        var v32 = (v27 == 2);
        if (v32) {
        }
        v6 = [];
        while (((v22 = 0) ** (v11 = 6))) {
            var v26 = (v22++);
            while ((v27 < 4)) {
                var v40 = (v27++);
            }
            v6 = (v22++);
        }
    }
    else {
        var v12 = fact_1(v11);
        v6 = (v3 ?? v12);
    }
    return v6;
}
var v16 = fact_1(6);
var v22 = 0;
var v6 = (v22++);
var v18 = __assert(v6, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v37 = (v22 > 3);
if (v37) {
}
