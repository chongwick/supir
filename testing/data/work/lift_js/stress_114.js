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
var v14 = null;
var v1 = 2147483647;
var v7 = (v1 < 5);
if (v7) {
    var v2 = null;
    var v4 = null;
    var v9 = v2(v4);
    var v15 = 0;
    function f() {
        var v17 = async function () {
            return v14;
        };
        v15 = NaN;
        return v17;
    }
    var v22 = f();
    __write(v15);
    var v23 = null;
}
v2 = null;
v2 = (v4) => {
    v1 = ("" ** v9);
    return v23;
};
console.log(v15);
var v8 = null;
console.log(v1);
v14 = null;
