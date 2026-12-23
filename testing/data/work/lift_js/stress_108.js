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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
function* __proto__(v2, v3) {
    var v22 = Math;
    return v22;
    var v39 = gen_31();
    for (var v41 of __values(v39)) {
        function* gen_31() {
            async function run() {
                var v27 = (await 7);
                return v27;
            }
            var v33 = (yield 1);
            var v3 = null;
            var v35 = (yield ["key", v3]);
            var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(__proto__) : undefined);
            var v37 = [v6];
            var v38 = (yield* v37);
        }
        console.log(1);
    }
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(__proto__) : undefined);
var v9 = __proto__(1, 7);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(__proto__) : undefined);
var v22 = Math;
var v23 = v22.PI;
var v13 = __proto__(1, v23);
console.log(v13);
console.log(v10);
var v20 = __proto__.test("a/bb/");
console.log(v20);
console.log(1);
var v29 = run();
var P = class P { #x = 1; };
