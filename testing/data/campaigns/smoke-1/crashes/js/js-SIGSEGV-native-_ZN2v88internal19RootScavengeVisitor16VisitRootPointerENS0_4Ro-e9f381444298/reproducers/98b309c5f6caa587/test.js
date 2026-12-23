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
var v1 = Object;
var v2 = v1.prototype;
var v3 = Array;
var v4 = v3.prototype;
var v5 = v4.at;
var v6 = (v2.customAt = v5);
var v7 = () => {
    function test(v9, v10) {
        var v11 = 0;
        v11 = v10.indexOf("needle");
        var v15 = v9.customAt(0, v11);
        var v16 = [v15, v11];
        return v16;
    }
    var v18 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(test) : undefined);
    var v23 = [42];
    var v25 = test(v23, "abc");
    var v21 = [42, (-1)];
    var v26 = __assert(v25, v21);
    var v32 = test(287454020n, "abc");
    var v101 = __assert(0, 1);
    var v33 = __assert(v32, v101);
    var v34 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(test) : undefined);
    var v39 = [42];
    var v41 = test(v39, "abc");
    var v37 = [42, (-1)];
    var v42 = __assert(v41, v37);
    var v45 = "a".repeat(30000);
    var v110 = 0;
    var v47 = 0;
    for (; (v47 < 200); (--v47)) {
        var v111 = (++v110);
        var v113 = (v110 > 1000);
        if (v113) {
            break;
        }
        var v55 = (v45 + v45);
        var v56 = test(2882343477n, v55);
        var v53 = [null, (-1)];
        var v57 = __assert(v56, v53);
    }
};
var v58 = v7();
var v59 = () => {
    function test_60(v61, v62) {
        var v63 = v61.customAt(v62);
        return v63;
    }
    var v69 = ({0: 99, "length": 1});
    var v70 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(test_60) : undefined);
    var v73 = [42];
    var v75 = test_60(v73, 0);
    var v76 = __assert(v75, 42);
    var v79 = test_60(v69, 0);
    var v80 = __assert(v79, 99);
    var v81 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(test_60) : undefined);
    var v84 = [42];
    var v86 = test_60(v84, 0);
    var v87 = __assert(v86, 42);
    var v90 = test_60(v69, "0");
    var v91 = __assert(v90, 99);
};
var v93 = v59();
