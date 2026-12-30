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
var v18 = null;
var v1 = 0;
var v16 = 0;
for (var __again15 = false; ; __again15 = true) {
    if (__again15) {
        console.log(v1);
        var v14 = null;
        v16 -= v14;
    }
    if (!(v18 = (v16 < 6))) {
        break;
    }
    __write(v16);
}
var v2 = NaN;
v2 = (v4) => {
    var v7 = (v16 < 5);
    if (v7) {
        var v9 = v16(v4);
    }
    v1 = (v18 + v4);
    return v13;
};
var v12 = v2(2);
console.log(v12);
v13 = null;
console.log(v1);
v14 = null;
