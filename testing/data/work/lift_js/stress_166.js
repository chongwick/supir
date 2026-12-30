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
var v26 = null;
var v23 = null;
var v22 = null;
var v4 = [10, 20, null];
var v10 = 0;
var v15 = (v10 == 2);
if (v15) {
}
var v9 = [1, 2, 10, 3];
console.log("none");
console.log("a");
while (((v26 = [(v23 = [v4, (v22 = NaN)])]) < v15)) {
    var v18 = (v10++);
}
__write(v23);
var v24 = null;
var v20 = (v24?.[1]);
console.log(v20);
console.log(v26);
v22 = null;
console.log(v9, v26);
