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
var v13 = null;
var v2 = null;
var v1 = 0;
v2 = (v4) => {
    var v15 = 1;
    v15 **= 4;
    if (v15) {
        var v9 = v2(v13);
        v15 = 1;
        var v16 = v15;
        v15 **= 4;
        v15 = "now a string";
        console.log(v15, v1);
    }
    v1 = (v16 + v4);
    return v1;
};
v2 = null;
var v12 = v1(2);
console.log(v12);
v13 = null;
__write(v2);
