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
var v14 = null;
function* gen_59() {
    var v61 = (yield 1);
    var v69 = null;
    console.log(v69);
    var v70 = null;
    var v63 = (yield [v70, v61]);
    var v65 = [2];
    var v66 = (yield v65);
}
function hot(v2, v3) {
    var v67 = gen_59();
    for (var v69 of __values(v67)) {
        console.log(v69);
        var v70 = null;
        while (v14) {
            var v40 = 0;
            var v45 = (v40 == 2);
            if (v45) {
                break;
            }
            var v48 = (v40++);
        }
    }
    var v22 = Math;
    var v23 = v22.PI;
    return v23;
}
var v4 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
try {
    eval("continue;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v30 = undefined;
var v9 = hot(v30, 2);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
console.log(1);
v14 = null;
async function run() {
    var v57 = 7;
    var v27 = (await v57);
    return v27;
}
var v16 = (typeof 1);
console.log(v16);
var v17 = null;
var v57 = 7;
var v27 = v57;
var v20 = v27.$x(2);
console.log(v20);
var v22 = Math;
var v23 = v22.PI;
console.log(v23);
var v29 = run();
