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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
function hot(v45, v46) {
    var v47 = (v45 + v46);
    return v47;
}
async function run() {
    var v70 = (await 7);
    return v70;
}
var v1 = 0;
var v2 = 0;
console.log(v1);
while ((v2 < 3)) {
    var v9 = (v1 < 3);
    if (v9) {
        continue;
        var v27 = (v9 <= 1);
        if (v27) {
            var v28 = 1;
        }
        else {
            var v25 = null;
            v28 = (v25 * run);
            continue;
            try {
                var v7 = (++v1);
                if (5) {
                    throw [];
                }
                v25 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
                __write(v1);
                var v43 = null;
                var v52 = hot(1, v43);
                var v53 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
                var v56 = hot(1, 1.5);
                console.log(v56);
                console.log(7);
                var v61 = /a\/b+\//gi;
                var v63 = v61.test("a/bb/");
                console.log(v63);
                console.log(v53);
                var v72 = run();
                var P = class P { #x = 1; };
            }
            catch (__e6) {
                var v75 = __e6;
            }
        }
    }
    var v21 = (v2++);
    function fact_23(v25 = 5) {
        var v28 = null;
        return v28;
    }
    var v38 = fact_23(6);
    var v40 = __assert(v38, 720);
    __write(v1);
    v43 = null;
}
