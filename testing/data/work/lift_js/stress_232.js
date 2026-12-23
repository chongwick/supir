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
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
var Base_15 = class Base_15 {
    static hello() {
        return "hi";
    }
};
function hot(v47, v48) {
    var v49 = (v47 + v48);
    return v49;
}
async function run() {
    var v72 = (await 7);
    return v72;
}
try {
    var v3 = (new Error("boom"));
    throw v3;
}
catch (__e1) {
if ((typeof Error === "function" && __e1 instanceof Error)) {
    var v6 = __e1;
    var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
    console.log(v7);
}
else if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    v6 = __e1;
    var Counter_21 = class Counter_21 extends __parent(Base_15) {
        n = 0;
        static STEP = 8;
        static log = null;
        constructor(v24 = 1) {
            super(...arguments);
            var v25 = this;
            var v26 = (v25.n = v24);
        }
        bump() {
            var v28 = this;
            var v30 = (v28.n += 2);
            return 1;
        }
    };
    throw Base_15;
}
else {
    throw __e1;
}
}
finally {
    console.log("done");
}
var v51 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v54 = hot(1, 2);
var v25 = this;
var v24 = null;
var v26 = (v25.n = v24);
var v55 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v26) : undefined);
var v58 = hot(1, 1.5);
console.log(v58);
var v61 = (typeof 1);
console.log(v61);
var v63 = /a\/b+\//gi;
var v65 = v63.test("a/bb/");
console.log(v65);
var v67 = Math;
var v68 = v67.PI;
console.log(v68);
var v74 = run();
var P = class P { #x = 1; };
