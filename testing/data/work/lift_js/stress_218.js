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
function constructor_1(v3 = 720) {
    var v6 = [];
    return v6;
}
var v3 = null;
var v11 = (v3 - "a");
var v5 = (v11 <= 1);
var v16 = constructor_1(v5);
var v22 = "b";
switch (v22) {
    default:
        console.log("a");
        var v27 = null;
        __write(v27);
        break;
        console.log("none");
}
var v18 = __assert(v16, 720);
if (v5) {
    var v6 = 1;
}
else {
    var v12 = constructor_1(1);
    v6 = (v3 * v12);
}
var v20 = (typeof strlen === "function" ? strlen : __missing)("");
console.log(v20);
