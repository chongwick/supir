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
var __native_ClearFunctionFeedback = __native("ClearFunctionFeedback");
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
function f1(v2, v3) {
    var v4 = v2[v3];
    var v6 = (v4 + 0.5);
    return v6;
    var v56 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(f1) : undefined);
}
var v8 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(f1) : undefined);
var v12 = [0, null, 2.5];
var v14 = (delete v12[1]);
var v15 = v12;
var v18 = f1(v15, 0);
var v19 = __assert(v18, 0.5);
var v22 = f1(v15, 9007199254740992);
var v23 = __assert(v22, 0.5);
var v24 = undefined;
try {
    v24 = eval("%DisableOptimizationFinalization()");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v26 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(f1, 10.0) : undefined);
var v29 = f1(v15, 0);
var v30 = __assert(v29, 0.5);
var v31 = undefined;
try {
    v31 = eval("%WaitForBackgroundOptimization()");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v32 = Object;
var v33 = v32.prototype;
var v36 = (v33[1] = 1.5);
var v39 = f1(v15, 1);
var v40 = __assert(v39, 2);
var v42 = undefined;
try {
    v42 = eval("%FinalizeOptimization()");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v46 = f1(v15, 1);
var v47 = __assert(v46, 2);
var v48 = (typeof __native_ClearFunctionFeedback === "function" ? __native_ClearFunctionFeedback(f1) : undefined);
