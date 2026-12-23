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
function __write_back(target, key, value) {
    if (target instanceof Map) {
        target.set(key, value);
    } else if (Array.isArray(target) || typeof target === "object" && target !== null
            && typeof target[Symbol.iterator] !== "function") {
        target[key] = value;
    }
}
function* __entries(value) {
    if (value === null || value === undefined) {
        return;
    }
    if (value instanceof Map) {
        yield* value.entries();
    } else if (typeof value[Symbol.iterator] === "function") {
        var index = 0;
        for (var item of value) {
            yield [index++, item];
        }
    } else {
        yield* Object.entries(value);
    }
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
async function run() {
    var v27 = (await 7);
    return v27;
}
function hot(v2, v3) {
    function twice_44() {
        var v36 = null;
        var v38 = (v36 == 2);
        if (v38) {
        }
        var v46 = null;
        return null;
        var v18 = /a\/b+\//gi;
        var v20 = v18.test("a/bb/");
        var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v20) : undefined);
        var v75 = null;
        var v68 = [1, v75];
        var v51 = null;
        var v71 = [3];
        var v72 = ({[v10]: v68, [v51]: v71});
        for (var __entry73 of __entries(v72)) {
            var v74 = __entry73[0];
            v75 = __entry73[1];
            console.log(v74, 7);
        }
    }
    var v75 = null;
    for (var __entry76 of __entries(v75)) {
        var v77 = __entry76[1];
        try {
        var v79 = (v77 == 2);
        if (v79) {
            continue;
        }
        v77 += 1;
        } finally {
            __write_back(v75, __entry76[0], v77);
        }
    }
    var v4 = (v2 + v3);
    return v4;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v9 = hot(1, 2);
var v18 = /a\/b+\//gi;
var v20 = v18.test("a/bb/");
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v20) : undefined);
var v36 = null;
var v38 = (v36 == 2);
console.log(v38);
var v16 = (typeof 1);
console.log(v16);
console.log(v9);
console.log(4);
var v29 = run();
var P = class P { #x = 1; };
