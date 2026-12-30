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
while (true) {
    var v4 = [1, 2, 3];
    var v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v8 = 1;
    if (v8) {
        v8 = (v5 < 3);
    }
    if (!v8) {
        break;
    }
    console.log("b");
    break;
    console.log(v5);
}
v4 = [1, 2, 3];
v5 = null;
