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
var v2 = null;
var v1 = 0;
var v10 = 0;
__L11: while ((v10 < 6)) {
    var v14 = (v10++);
    var v15 = 0;
    while ((v15 < 4)) {
        var v20 = (v15 == 2);
        if (v20) {
            continue __L11;
        }
        else {
            while (((v2 = 0) < null)) {
                var v34 = [1, 2, 3, 4, 5, 6, 7];
                var v35 = (v36) => {
                    var v38 = (v36 == 2);
                    if (v38) {
                        return 0;
                    }
                    var v31 = 0;
                    v31 += 2;
                };
                var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
                var v46 = 0;
                var v44 = 0;
                v44 += v46;
                v1 = (v44 + v43);
                var v7 = v1;
                var v8 = (v2++);
            }
            var v25 = (v10 > 3);
            if (v25) {
                break __L11;
            }
        }
        var v28 = (v15++);
        function hot(v57, v58) {
            var v59 = (v57 + v58);
            return v59;
        }
        var v61 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
        var v64 = hot(1, 2);
        var v65 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
        var v68 = hot(1, 1.5);
        console.log(v68);
        var v71 = (typeof 1);
        console.log(v71);
        var v73 = /a\/b+\//gi;
        var v75 = v73.test("a/bb/");
        console.log(v75);
        var v77 = Math;
        var v78 = v77.PI;
        console.log(v78);
        async function run() {
            var v82 = (await 7);
            return v82;
            v35 = (v36) => {
                var v38 = (v36 == 2);
                if (v38) {
                    return 0;
                }
                var v31 = 0;
                v31 += 2;
            };
        }
        var v84 = run();
        var P = class P { #x = 1; };
var v85 = undefined;
    }
    v46 = 0;
    for (; (v46 < 20); (v46++)) {
        var v51 = (v85 % 2);
        if (v51) {
            continue;
        }
        v44 += v46;
    }
    var v29 = (v10++);
}
console.log(v10, v15);
v2 = 0;
console.log(v1, v7);
