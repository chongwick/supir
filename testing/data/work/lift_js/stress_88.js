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
var v1 = "world";
var v8 = [10, 20, 30];
var v14 = 0;
var v17 = (v14 < 5);
var v27 = [v8, v17];
console.log(v27);
var v28 = null;
var v13 = [1, v28, 2, 3];
console.log(v13, v14);
var v32 = null;
var v3 = `hello ${v32} x${3}`;
__write(v3);
var v19 = (v14 == 2);
if (v19) {
}
while (v17) {
    var v22 = (v14++);
}
var v24 = (v8?.[1]);
console.log(v24);
var v30 = [4];
console.log(v30);
