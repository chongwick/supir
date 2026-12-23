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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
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
var v30 = null;
function hot(v2, v3) {
    var v4 = (v2 + v3);
    return v4;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v9 = hot(1, v10);
async function run() {
    var v27 = (await 7);
    return v27;
    var v34 = [1, v30, 2];
    var v39 = ({"a": 1, [v9]: 2});
    var v42 = ((v34 ??= [])[0] = 9);
    var v44 = __push((v34 ??= []), 4);
    var v47 = ((v39 ??= [])["a"] += 5);
    var v51 = (((v39 ??= [])[2147483647] ??= {})["d"] = 7);
    var v54 = [...__values(v34), 0];
    var v56 = (delete v39?.["b"]);
    var v3 = null;
    var v58 = (v54?.[v3]);
    console.log(v58);
    var v60 = (v34 = undefined);
}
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
x = 010;
v30 = undefined;
