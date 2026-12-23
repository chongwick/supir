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
var v45 = null;
var v43 = null;
function hot(v2, v3) {
    return v43;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v9 = hot(1, 2);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v13 = hot(1, 1.5);
console.log(v13);
var v16 = (typeof 1);
console.log(v16);
var v18 = /a\/b+\//gi;
var v20 = v18.test(Infinity);
__write(v20);
var v21 = null;
var v22 = Math;
var v23 = v22.PI;
console.log(v23);
function* _9lives() {
    var v27 = v45;
    return v27;
    v45 = 5;
    console.log(v45);
}
var v29 = _9lives();
var P = class P { #x = 1; };
var v31 = 0;
var v32 = null;
v32 = (v34) => {
    v31 += v29;
    return v31;
};
console.log(1);
v43 = null;
console.log(v31);
var v37 = (v31 <= 5);
if (v37) {
    var v34 = null;
    var v39 = v32(v34);
    for (var __again46 = false; ; __again46 = true) {
        if (__again46) {
            var v27 = v45;
            var v50 = (v43 > v27);
            if (!v50) {
                break;
            }
        }
        v45 = (v37 + v21);
    }
}
