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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
var v10 = null;
async function run() {
    return v10;
}
function hot(v2, v3) {
    return (-2147483648);
    async function* caf_e9__31({w: v32, h: v34 = 2} = {}) {
        var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(3) : undefined);
        var v35 = (v10 * v34);
        return v35;
    }
    var v39 = caf_e9__31({ w: 3, h: 4 });
    console.log(v39);
    var v42 = run;
    var v43 = (new (__constructible(v42))());
    var v44 = __clone(v10);
    var v45 = (delete v44?.x);
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v27 = 7;
var v9 = hot(1, v27);
v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(3) : undefined);
var v32 = null;
console.log(v32);
console.log(hot);
var v18 = /a\/b+\//gi;
var v20 = v18.test((-2147483648));
console.log(v20);
var v23 = (v27?.PI);
console.log(v23);
var v29 = run();
var Point_41 = class Point_41 {
};
var P = class P { #x = 1; };
