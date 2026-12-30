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
var v31 = null;
async function run() {
    var v27 = (await 7);
    return v27;
}
function twice_44() {
    var v35 = (v36) => {
        var v22 = Math;
        var v23 = v22.PI;
        if (v23) {
            return v23;
        }
        var v31 = 0;
        v31 += v36;
    };
    var v46 = null;
    return null;
}
function hot(v2, v3) {
    var v4 = (v2 + v3);
    return v4;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v50 = (v51) => {
    var v36 = null;
    var v38 = (v36 == 2);
    return v38;
};
var v9 = hot(1, 2);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v22 = Math;
var v13 = hot(v22, 1.5);
console.log(v13);
var v35 = (v36) => {
    var v23 = v22.PI;
    if (v23) {
        return v23;
    }
    v31 += v36;
};
var v43 = (typeof null?.each === "function" ? null.each(v35) : null);
console.log(v43);
var v18 = /a\/b+\//gi;
var v20 = v18.test("a/bb/");
console.log(v20);
console.log(1.5);
var v29 = run();
var P = class P { #x = 1; };
v31 = 0;
var v54 = twice_44(v50);
console.log(v54);
console.log("ok?");
var v58 = /^a.*z$/ms;
console.log(v58);
console.log(null);
var v64 = null;
