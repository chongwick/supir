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
if ("b") {
    var v32 = [1, 2, 3];
    var v33 = (typeof v32?.shift === "function" ? v32.shift() : null);
    var v36 = (v33 < 3);
}
console.log("none");
var v1 = "A".repeat(65536);
__write("a");
var v6 = null;
switch (v6) {
    case "a":
        console.log("none");
        console.log("a");
        v32 = [1, 2, 3];
        v33 = null;
        while (true) {
            v33 = (typeof v32?.shift === "function" ? v32.shift() : null);
            v36 = v32;
            if (!v36) {
                break;
            }
            console.log(v33);
        }
    case "b":
        var v15 = (-2147483648);
        console.log("a");
        break;
}
switch (v36) {
    case "b":
        console.log("b");
        break;
}
