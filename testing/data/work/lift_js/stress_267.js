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
var v2 = null;
var v22 = "";
var v36 = v22;
console.log("now a string", v36);
var v13 = null;
var v24 = (v13 > 0);
function late(v7, ...v8) {
    var v10 = (v7 + v2);
    return v10;
}
var v4 = late(Number.MAX_VALUE);
console.log(v4);
var v5 = null;
if (v24) {
    v22 = 2;
    var v27 = "only here";
}
else if (v5) {
    v22 = 4;
    function inner() {
        var v7 = null;
        var v10 = (v7 + v2);
        return v10;
        v22 = "";
        console.log(v22, v27);
    }
    v22 = 3;
}
v2 = null;
v2 = 10;
console.log(false);
__write(late);
