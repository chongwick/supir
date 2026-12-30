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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v31 = null;
var v4 = [3, 1, 2];
var v9 = ({"a": 1, "b": 2});
function f() {
    v31 = 5;
    var v36 = (2)();
    return v36;
}
var v12 = ((v4 ??= [])[0] = 9);
var v17 = () => {
    return v31;
};
var v14 = __push((v4 ??= []), 4);
var v2 = 1;
v17 = ((v2 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})[v2] = 7);
var v24 = [4, 0];
var v8 = 2;
var v26 = (delete v8?.["b"]);
console.log(v14);
var v30 = (v17 = undefined);
v31 = 0;
var v38 = f();
__write(v31);
