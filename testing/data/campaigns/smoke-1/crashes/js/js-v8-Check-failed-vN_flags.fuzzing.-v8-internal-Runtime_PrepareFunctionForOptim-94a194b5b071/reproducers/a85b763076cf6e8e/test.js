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
function foo_1() {
    var v105 = ((typeof Math === "undefined" ? undefined : Math)?.sqrt?.((-9007199254740991)) ?? null);
    var v5 = ((typeof Math === "undefined" ? undefined : Math)?.trunc?.(v105) ?? null);
    return v5;
}
var v7 = foo_1();
function test_char_at(v31, v32) {
    var v33 = v31.charAt(v32);
    return v33;
}
var v46 = ({"4294967296": test_char_at, "oob_val": ""});
function test_char_code_at(v35, v36) {
    var v37 = v35.charCodeAt(v36);
    return v37;
}
var v50 = ({"fn": test_char_code_at, "oob_val": NaN});
function test_code_point_at(v39, v40) {
    var v41 = v39.codePointAt(v40);
    return v41;
}
var v54 = ({"fn": test_code_point_at, "oob_val": null});
var v55 = [v46, v50, v54];
for (var v57 of v55) {
    var v8 = foo_1();
    var v58 = null;
    var v59 = null;
    var v60 = ({fn: v58, oob_val: v59} = v57);
    var v61 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v58) : undefined);
    var v64 = v58("hello", 0);
    var v67 = v58("hello", "1");
    var v68 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v58) : undefined);
    var v85 = ({});
    var v87 = 0;
    for (; (v87 < 10001); (v87++)) {
        var v90 = v85;
        var v92 = (String("a") + String(v87));
        var v93 = (v85[v92] = v85);
    }
    var v71 = v58("hello", 10);
    var v72 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v58) : undefined);
    var v75 = v58("hello", (-1));
    var v76 = __assert(v75, v59);
    var v78 = [(-1)];
    var v79 = (new Float64Array(v78));
    var v81 = v79[0];
    var v83 = v58("hello", v81);
    var v84 = __assert(v83, v59);
}
