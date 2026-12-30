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
async function* caf_e9_(v2, v3) {
    var v18 = /a\/b+\//gi;
    var v4 = (v18 + v3);
    return v4;
}
function f() {
    var v31 = null;
    var v33 = async () => {
        return v31;
    };
    v31 = 5;
    return 2;
}
async function run() {
    return f;
    var v31 = 0;
    var v38 = f();
    console.log(2);
}
var v29 = run();
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v29) : undefined);
var v2 = null;
var v9 = caf_e9_(v2, f);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(1) : undefined);
var v13 = caf_e9_(1, 1.5);
console.log(v13);
var v26 = (typeof 1);
console.log(v26);
var v27 = v26;
var v20 = v27.test("a/bb/");
console.log(v20);
var v22 = Math;
var v23 = v22.PI;
console.log(v23);
var v30 = undefined;
try {
    v30 = eval("use(); function use() { return 1; } function* more() { yield 1; }");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
