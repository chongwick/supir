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
var v10 = null;
function hot(v2, v3) {
    var v33 = () => {
        function f() {
            var v31 = 5;
            return "a/bb/";
        }
        var v7 = 0;
        return v7;
    };
    var v4 = (v2 + v3);
    return v4;
}
async function run() {
    var v2 = null;
    var v3 = null;
    var v4 = (v2 + v3);
    return v4;
    var v40 = NaN;
    var v41 = v40;
    var v27 = (await 7);
    v40 = (v27 + 4);
    v10 = (-0);
    console.log(v10, v41);
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v13 = hot(1, 1.5);
var v40 = NaN;
var v9 = hot(v13, v40);
v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
console.log(v13);
var v33 = () => {
    var v7 = 0;
    return v7;
};
var v16 = (typeof v33);
console.log(v16);
var v20 = (1.5).test("a/bb/");
console.log(v20);
var v22 = Math;
var v23 = (v22?.PI);
console.log(v23);
var v29 = run();
var P = class P { #x = 1; };
