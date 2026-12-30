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
var v29 = null;
async function run() {
    return "a";
}
var v4 = [1, 2];
var v7 = [[]];
var v8 = ({"a": v4, "b": v7});
for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    function hot(v22, v23) {
        var v24 = (v22 + v29);
        return v24;
    }
    var v13 = null;
    var v15 = (v13 == 2);
    if (v15) {
        continue;
        var v26 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
        v29 = hot(1, 2);
        var v30 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
        var v33 = hot(null, 1.5);
        console.log(v33);
        var v36 = (typeof 1);
        console.log(v36);
        var v38 = /a\/b+\//gi;
        var v40 = v38?.["caf\xe9"]("a/bb/");
        console.log(v40);
        var v42 = Math;
        var v43 = v42.PI;
        console.log(v43);
        var v49 = run();
        var P = class P { #x = 1; };
    }
    console.log(v10, v13);
    for (var __entry12 of __entries(v11)) {
        v13 = __entry12[1];
        try {
        v13 += hot;
        } finally {
            __write_back(v11, __entry12[0], v13);
        }
    }
}
