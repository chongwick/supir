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
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
var v21 = null;
async function run() {
    return true;
}
var v56 = 0;
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v56) : undefined);
function hot(v2, v26) {
    var v18 = /a\/b+\//gi;
    var v20 = v18.$x("a/bb/");
    var v4 = (v2 + v20);
    return v4;
    v56 = 0;
    for (; (v21 < v26); v56 += 2) {
        var v53 = "A".repeat(65536);
        var v23 = (v53?.PI);
        console.log(v23);
    }
}
var v9 = hot(1, 2);
var v45 = 1208925819614629174706176n;
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v45) : undefined);
var v13 = hot(1, 1.5);
console.log(v13);
var v53 = "A".repeat(65536);
var v23 = (v53?.PI);
console.log(v23);
var v24 = null;
var v16 = (typeof v24);
console.log(v16);
var v18 = /a\/b+\//gi;
var v20 = v18.$x("a/bb/");
console.log(v20);
v21 = null;
var v49 = run();
var P = class P { #x = 1; };
