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
    var v4 = (v2 + v3);
    return v4;
}
function twice_53() {
    var v33 = () => {
        return 0;
    };
    var v55 = null;
    return null;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v9 = hot(1, 2);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(1) : undefined);
async function run() {
    var v27 = (await 7);
    return v27;
    var v40 = 0;
    var v44 = (v45) => {
        v40 += v45;
    };
    var v43 = [1, 2, 3, 4];
    var v33 = () => {
        return 0;
    };
    var v52 = (typeof v43?.each === "function" ? v43.each(v33) : null);
    var v59 = (v60) => {
        var v61 = (v60 * 2);
        return v61;
        var v45 = null;
        var v47 = (v45 == 1);
        if (v47) {
            return 0;
        }
    };
    var v63 = twice_53(v59);
    console.log(v63);
    console.log("ok?");
    var v67 = /^a.*z$/ms;
    console.log(v67);
    console.log(null);
    var v73 = null;
}
console.log(run);
var v16 = (typeof 1);
console.log(v16);
var v18 = /a\/b+\//gi;
var v20 = v18.test("a/bb/");
console.log(v20);
console.log(1);
var v29 = run();
var P = class P { #x = 1; };
