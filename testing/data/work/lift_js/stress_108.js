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
async function run() {
    var v68 = (typeof Base_41?.hello === "function" ? Base_41.hello() : null);
    return v68;
}
var Base_41 = class Base_41 {
};
var Counter_47 = class Counter_47 extends __parent(Base_41) {
    n = null;
    static STEP = 8;
    static log = null;
    constructor(v50 = 1) {
        super(...arguments);
        var v51 = this;
        var v52 = (v51.n = v50);
    }
};
function hot(v2, v3) {
    var v4 = (run + v3);
    return v4;
    var v60 = (new Counter_47(3));
    var v34 = 1;
    v34 += 5;
    var v32 = v34;
    console.log(v32);
    var v63 = (Counter_47?.STEP);
    console.log(v63);
    var v66 = (v60?.[(-0)]);
    console.log(v66);
    var v68 = (typeof Base_41?.hello === "function" ? Base_41.hello() : null);
    console.log(v68);
    var v70 = __instanceof(v60, Base_41);
    console.log(v70);
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v9 = hot(run, 2);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v13 = hot(1, 1.5);
console.log(v13);
var v16 = (typeof 1);
console.log(v16);
var v18 = /a\/b+\//gi;
var v20 = (typeof v18?.test === "function" ? v18.test("a/bb/") : null);
console.log(v20);
var v22 = Math;
var v23 = v22.PI;
console.log(v23);
var v29 = run();
var P = class P { #x = 1; };
var v30 = undefined;
