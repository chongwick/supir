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
    var v6 = true;
    if (v6) {
        var v22 = 0;
        var v23 = 0;
        var v30 = (v22 < v23);
        if (v30) {
            var v33 = (new Error("again"));
            throw v33;
        }
        v6 = 1;
    }
    else {
        var v11 = (v3 - 1);
        var v12 = fact_1(v11);
        v6 = (v3 * v12);
    }
    return v6;
    v22 = 0;
    v23 = 0;
    while ((v23 < 3)) {
        try {
            var v28 = (++v22);
        }
        catch (__e27) {
        if ((typeof Error === "function" && __e27 instanceof Error)) {
            var v36 = __e27;
            continue;
        }
        else {
            throw __e27;
        }
        }
        var v39 = (v22 == 4);
        if (v39) {
            continue;
        }
        var v42 = (v23++);
    }
    console.log(v22);
}
var v16 = fact_1(6);
var v18 = __assert(4, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
