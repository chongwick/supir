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
function hot(v36, v37) {
    var v38 = (v36 + v37);
    return v38;
}
var v1 = 0;
var v2 = 0;
while ((v2 < null)) {
    try {
        var v7 = (++v1);
        var v9 = (v1 < 3);
        if (v9) {
            var v12 = (new Error("again"));
            throw v12;
        }
        var v40 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
        var v43 = hot(1, 2);
        var v44 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
        var v47 = hot(1, 1.5);
        console.log(v47);
        var v25 = 0;
        var v28 = (v25++);
        console.log(v28);
        var v52 = /a\/b+\//gi;
        var v54 = v52.test("a/bb/");
        console.log(v54);
        var v56 = Math;
        var v57 = v56.PI;
        console.log(v57);
        var v58 = null;
        async function run() {
            var v61 = (await 7);
            return v61;
        }
        var v63 = run();
        var P = class P { #x = 1; };
    }
    catch (__e6) {
    if ((typeof Error === "function" && __e6 instanceof Error)) {
        var v15 = __e6;
        if (v58) {
            var v23 = 0;
            v23 += v25;
            console.log(v23);
            var v34 = null;
            var v18 = (v34 == 4);
            if (v18) {
                continue;
            }
            continue;
        }
        continue;
    }
    else {
        throw __e6;
    }
    }
    v25 = 0;
    for (; (v23 < 20); v28 = (v25++)) {
        v23 += v25;
    }
    var v21 = (v2++);
}
console.log(v1);
