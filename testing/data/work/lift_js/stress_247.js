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
var v1 = 0;
function hot(v24, v25) {
    var v26 = (v24 + v25);
    return v26;
}
console.log(v1);
var v13 = 1;
var v14 = 2;
var v3 = 0;
for (; (v3 < 20); (v16++)) {
    var v8 = (v3 % 2);
    if (v8) {
        continue;
    }
    async function run() {
        var v16 = v13;
        v16 += 5;
        return v16;
    }
    var v16 = v13;
    v16 += 5;
    console.log(v16);
    var v36 = null;
    v1 += v36;
    var v28 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
    var v15 = () => {
        v16 = v13;
        v16 += 5;
        v14 = v16;
        return v16;
    };
    var v21 = (typeof v15 === "function" ? v15 : __missing)();
    var v31 = hot("A".repeat(65536), v21);
    var v32 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
    var v38 = (typeof 1);
    console.log(v38);
    var v42 = v14.test("a/bb/");
    console.log(v42);
    console.log(v1);
    var v51 = run();
    var P = class P { #x = 1; };
}
v21 = (typeof v15 === "function" ? v15 : __missing)();
v8 = (v3 % 2);
console.log(v21, v8, v14);
