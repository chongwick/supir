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
function __missing() {
    return null;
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
var v1 = 0;
function f() {
    while (true) {
        var v24 = [1, 2, 3];
        var v25 = (typeof v24?.shift === "function" ? v24.shift() : null);
        var v32 = v25;
        if (!1) {
            break;
        }
        __write(v25);
        v32 = null;
    }
    v1 = 5;
    var v3 = () => {
        return v1;
    };
    if (v32) {
        var v28 = (v25 < 3);
    }
    var v6 = (typeof v3 === "function" ? v3 : __missing)();
    return v6;
}
var v8 = f();
console.log(3);
var v14 = [1, 2, 3, 4];
var v15 = null;
var v16 = null;
var v17 = null;
var v18 = ([v15, v16, ...v1] = v14);
var v19 = ([v16, v15] = v14);
console.log(v15, v16, 3);
