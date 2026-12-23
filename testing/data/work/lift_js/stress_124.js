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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var v6 = null;
var v52 = null;
function hot(v29, v30) {
    var v31 = __cmp(v29, v30);
    return v31;
}
var v1 = 5;
do {
    v1 -= 1;
    try {
        async function run() {
            while ((typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined)) {
                v52 = run;
                var v13 = (++v52);
                break;
                var v9 = 0;
                var v26 = (v9++);
            }
            var v6 = (v1 > 2147483647);
            return v6;
        }
    }
    catch (__e14) {
        var v59 = __e14;
    }
    var v16 = (0 % "a/bb/");
    switch (v16) {
        case "":
            continue;
        default:
            var v49 = Math;
            var v50 = v49.PI;
            console.log(v50);
            var v51 = null;
            var v22 = __push((v51 ??= []), 0);
    }
} while ((v6 = (v1 > 2147483647)));
__write(v1);
