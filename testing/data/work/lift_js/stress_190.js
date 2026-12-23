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
var v16 = (typeof ""?.getMessage === "function" ? "".getMessage() : null);
console.log(v16);
var v13 = 0;
while (true) {
    var v15 = null;
    var v5 = (v15 < "boom");
    if (!v5) {
        break;
    }
    var v2 = true;
    var v1 = (v13 + v2);
    var v7 = v15;
    try {
        throw v2;
    }
    catch (__e10) {
    if ((typeof TypeError === "function" && __e10 instanceof TypeError) || (typeof RangeError === "function" && __e10 instanceof RangeError)) {
        v15 = __e10;
        throw v16;
    }
    else {
        throw __e10;
    }
    }
    var v8 = (v16++);
}
v2 = true;
console.log(v1, v7);
