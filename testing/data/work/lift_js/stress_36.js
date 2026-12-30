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
function hot(v2, v3) {
    var v40 = null;
    var v4 = (1 + "A".repeat(65536));
    return v4;
    var v31 = 0;
    while ((v31 < (v40 = 2))) {
        var v46 = (9223372036854775807 > 3);
        if (v46) {
            break;
        }
        var v36 = 0;
        var v41 = (v36 == v40);
        if (v41) {
            continue;
        }
        var v35 = (v31++);
        while (true) {
            var v75 = [];
            var v49 = (v75++);
            if (!v49) {
                break;
            }
        }
        var v50 = (v31++);
    }
    console.log(v31, v36);
}
async function run() {
    var v27 = (await 7);
    return v27;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v9 = hot(v6, 2);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v13 = hot(1, 1.5);
console.log(v13);
var v16 = (typeof 1);
console.log(v16);
var v22 = Math;
console.log(v22);
var v23 = v22.PI;
console.log(v23);
var v29 = run();
var P = class P { #x = 1; };
