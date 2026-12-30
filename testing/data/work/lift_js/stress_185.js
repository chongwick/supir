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
var v39 = null;
function fact_40(v42 = null) {
    var v45 = null;
    return v45;
}
function hot(v2, v3) {
    var v18 = /a\/b+\//gi;
    var v4 = (v39 + v18);
    return v4;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v8 = 2;
var v9 = hot("a/bb/", v8);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v13 = hot(1, 1.5);
console.log(v13);
async function run() {
    var v27 = (await 7);
    return v27;
}
console.log(run);
var v18 = /a\/b+\//gi;
var v20 = v18.test("a/bb/");
console.log(v20);
var v2 = null;
var v23 = v2.PI;
console.log(v23);
var v29 = run();
var P = class P { #x = 1; };
var v31 = 0;
function f() {
    var v33 = () => {
        return v31;
    };
    v8 = 5;
    var v36 = v33();
    return v36;
}
var v38 = f();
console.log(v31);
v39 = null;
var v42 = null;
var v44 = (v42 <= 1);
if (v44) {
    var v50 = (v42 - 1);
    var v51 = fact_40(v50);
    var v45 = (v20 * v51);
    v45 = 1;
}
