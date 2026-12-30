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
var v59 = null;
async function run() {
    var v62 = (await 7);
    return v62;
}
var v4 = [10, run, 30];
var v9 = [1, 2, 2, 3];
var v10 = Number.MAX_VALUE;
var v53 = /a\/b+\//gi;
var v55 = v53?.["caf\xe9"]("a/bb/");
console.log(v55);
var v56 = null;
var v20 = (v56?.[2]);
console.log(v20);
var v26 = [4];
console.log(v26);
var v27 = null;
var v29 = 5;
var v23 = [v27, v29];
console.log(v23);
var v33 = null;
while ((v10 < 5)) {
    function hot(v37, v38) {
        var v39 = (v37 + v59);
        return v39;
    }
    var v15 = (v10 == 2);
    if (v15) {
        break;
        do {
            v29 -= 1;
            var v41 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
            var v44 = hot(1, 2);
            var v45 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
            var v48 = hot(1, v33);
            console.log(v48);
            var v49 = null;
            console.log(v49);
            var v57 = Math;
            var v58 = v57.PI;
            console.log(v58);
            v59 = null;
            var v64 = run();
            var P = class P { #x = 1; };
        } while ((v29 > v33));
    }
    var v18 = (v10++);
    v29 = 5;
    __write(v29);
}
console.log(v9, v10);
