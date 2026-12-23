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
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
function hot(v2, v3) {
    function fact_31(v33 = 5) {
        var v42 = 2147483647;
        console.log(1);
        var v24 = null;
        var v9 = hot(v24, 1);
        var v50 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v50);
        var v51 = null;
        var v35 = (v9 <= v51);
        if (v35) {
            var v36 = Number.EPSILON;
        }
        var v2 = null;
        return v2;
    }
    var v16 = /a\/b+\//gi;
    var v20 = v16?.arguments("a/bb/");
    var v4 = (v20 + v3);
    return v4;
}
async function delete_() {
    var v27 = (await 7);
    return v27;
}
var v50 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v50);
var v51 = null;
console.log(v51);
var v14 = null;
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v14) : undefined);
console.log(1);
var v24 = null;
var v9 = hot(v24, 1);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v33 = null;
var v36 = (v33 * 720);
var v16 = (typeof 1);
console.log(v16);
var v20 = v16?.arguments("a/bb/");
console.log(v20);
var v29 = delete_();
var P = class P { #x = 1; };
