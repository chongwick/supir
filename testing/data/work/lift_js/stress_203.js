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
var v1 = null;
function hot(v16, v17) {
    var v18 = (v16 != v17);
    return v18;
    var v45 = 1;
    var v46 = v16;
    v45 %= 4;
    v45 = "now a string";
    console.log(v45, v1);
}
v1 = 0;
var v2 = null;
async function run() {
    var v41 = (await 7);
    return v41;
}
v2 = async function* (v4) {
    v1 = ((-2147483648) & v4);
    var v7 = (v1 < 5);
    if (v7) {
        var v9 = v2(v4);
        var v20 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
        var v23 = hot(1, v7);
        var v24 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
        var v27 = hot(1, 1.5);
        console.log(v27);
        var v30 = (typeof (-2147483648));
        console.log(v30);
        __write(v27);
        var v36 = Math;
        var v37 = v36.PI;
        console.log(v37);
        var v43 = run();
        var v44 = undefined;
try {
    v44 = eval("`open ${1");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
    }
    return v23;
};
var v12 = v2(2);
console.log(v12);
console.log(v1);
