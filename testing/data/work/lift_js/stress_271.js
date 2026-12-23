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
function hot(v15, v16) {
    if (6) {
        var v49 = 1;
    }
    else {
        var v46 = null;
        var v54 = ("a/bb/" - 1);
        var v55 = fact_44(v54);
        v49 = (v46 * v55);
    }
    var v17 = ("a/bb/" + 5);
    return v17;
}
function fact_44(v46 = 5) {
    var v49 = null;
    return v49;
}
var v1 = 1;
async function run() {
    console.log(720);
    var v64 = null;
    var v40 = (await v64);
    return v40;
}
v1 = 4;
var v35 = Math;
var v3 = (v1 > v35);
if (v3) {
    v1 = 2;
    var v6 = "only here";
}
else if ((v1 < (-5))) {
}
v1 = 3;
var v19 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v31 = /a\/b+\//gi;
var v33 = v31.test("a/bb/");
var v22 = hot(1, v33);
var v23 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v26 = hot(1, 1.5);
console.log(v26);
var v29 = (typeof 1);
console.log(v29);
console.log(v33);
var v36 = v35.PI;
console.log(v36);
var v42 = run();
var P = class P { #x = 1; };
console.log(1, v6);
