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
var v1 = 1;
var v2 = 2;
var v26 = (typeof 1);
var v9 = (typeof v26 === "function" ? v26 : __missing)();
console.log(v9, v1, v2);
async function run() {
    var v37 = (await 7);
    return v37;
}
var v3 = () => {
    var v4 = v1;
    var v28 = /a\/b+\//gi;
    var v30 = v28.test("a/bb/");
    v4 = (v30 + 5);
    v2 = v4;
    return v4;
    function hot(v12, v13) {
        var v14 = (v12 + v13);
        return v14;
    }
    var v16 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
    var v19 = hot(1, v9);
    var v20 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
    var v23 = hot(1, 1.5);
    console.log(v23);
    console.log(v26);
    console.log(v30);
    var v32 = Math;
    var v33 = v32.PI;
    console.log(v33);
    var v39 = run();
    delete gone;
};
