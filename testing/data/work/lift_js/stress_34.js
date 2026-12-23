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
var v35 = null;
var v23 = null;
var v22 = null;
var v2 = null;
function late(v7, ...v8) {
    function inner() {
        var v10 = (v7 + v2);
        return v10;
    }
    var v12 = inner();
    return v12;
    v23 = (v25) => {
        v22 += v25;
        var v28 = (v22 < (-2147483648));
        if (v28) {
            var v30 = v23(v25);
            var v40 = (v35 * 5);
        }
        return v22;
    };
}
var v4 = late(1);
__write(v4);
v2 = 10;
var v16 = [1, 2];
var v17 = v16.map(late);
console.log(v17);
var v20 = late(...v16);
console.log(v20);
v22 = 0;
v23 = null;
var v40 = null;
var v33 = v23(v40);
console.log(v33);
var v34 = null;
console.log(v22);
v35 = null;
