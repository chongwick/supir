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
var __native_NeverOptimizeFunction = __native("NeverOptimizeFunction");
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
var v3 = (typeof __native_NeverOptimizeFunction === "function" ? __native_NeverOptimizeFunction([]) : undefined);
var v5 = (typeof __native_NeverOptimizeFunction === "function" ? __native_NeverOptimizeFunction(1) : undefined);
var v6 = ({});
var v7 = (typeof __native_NeverOptimizeFunction === "function" ? __native_NeverOptimizeFunction(v6) : undefined);
var v8 = undefined;
try {
    v8 = eval("%NeverOptimizeFunction()");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v9 = console;
var v10 = v9.log;
var v11 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v10) : undefined);
var v35 = v11.prototype;
var v13 = v35.log;
var v14 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v13) : undefined);
