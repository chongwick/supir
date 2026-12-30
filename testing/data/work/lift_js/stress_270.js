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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
async function run() {
    var v39 = (await 7);
    return v39;
}
function hot(v14, v15) {
    var v16 = (v14 + v15);
    return v16;
}
function* gen_1() {
    var v3 = (yield 1);
    var v5 = (yield ["key", v3]);
    var v7 = [2];
    var v8 = (yield* v7);
}
var v30 = /a\/b+\//gi;
for (var v11 of __values(v30)) {
    console.log(v11);
    var v18 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
    var v21 = hot(1, 2);
    var v32 = run.test("a/bb/");
    console.log(v32);
    var v33 = null;
    var v22 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v33) : undefined);
    var v39 = 7;
    var v25 = hot(1, v39);
    console.log(v25);
    var v28 = (typeof 1);
    console.log(v28);
    var v34 = Math;
    var v35 = v34.PI;
    console.log(v35);
    var v41 = run();
    var P = class P { #x = 1; };
}
