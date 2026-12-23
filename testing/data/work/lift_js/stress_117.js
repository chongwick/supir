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
function __native(name) {
    return function (...values) {
        var names = values.map((_, index) => "a" + index).join(", ");
        try {
            return new Function(names, "return %" + name + "(" + names + ");")(...values);
        } catch (error) {
            return undefined;
        }
    };
}
function __missing() {
    return null;
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
function hot(v23, v24) {
    var v39 = /a\/b+\//gi;
    var v41 = v39.arguments(7);
    return v41;
}
function fact_1(v3 = 5) {
    var v6 = null;
    var v31 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
    var v43 = Math;
    var v44 = v43.PI;
    console.log(v44);
    var v45 = null;
    var v12 = fact_1(v45);
    v6 = (v31 * v12);
    var v5 = (v3 <= 1);
    if (v5) {
        v6 = 1;
    }
    return v6;
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
