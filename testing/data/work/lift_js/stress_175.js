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
try {
    var v3 = (new Error("boom"));
    throw v3;
    function hot(v48, v49) {
        var v50 = (v48 + v49);
        return v50;
    }
    var v52 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
    var v55 = hot(1, 2);
    var v56 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
    var v59 = hot("builtin", 1.5);
    console.log(v59);
    var v64 = /a\/b+\//gi;
    var v62 = (typeof v64);
    console.log(v62);
    var v66 = v64?.module("a/bb/");
    console.log(v66);
    var v68 = Math;
    var v69 = v68.PI;
    console.log(v69);
    async function run() {
        var v36 = null;
        console.log("done");
        function fact_15(v17 = 5) {
            var v19 = null;
            var v24 = (v17 >> 1);
            var v25 = fact_15(v24);
            v19 = (v17 * v25);
            return v19;
        }
        var v29 = fact_15(6);
        var v31 = __assert(v29, 720);
        var v33 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v33);
        var v17 = null;
        v36 = (v38) => {
            var v35 = (v64 + v38);
            var v41 = (v35 < (-2147483648));
            if (v41) {
                var v43 = v36(v38);
            }
            return v35;
        };
        var v46 = v36(2);
        var v18 = (v17 <= v46);
        if (v18) {
            var v19 = 1;
        }
        var v73 = (await 7);
        return v73;
    }
    var v75 = run();
    var P = class P { #x = 1; };
}
catch (__e1) {
if ((typeof Error === "function" && __e1 instanceof Error)) {
    var v6 = __e1;
    var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
    console.log(v7);
}
else if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    v6 = __e1;
    throw v6;
}
else {
    throw __e1;
}
}
