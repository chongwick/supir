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
var v7 = null;
var v1 = null;
v7 = () => {
    var v5 = "";
    var v8 = v5;
    var v3 = `hello ${v1} x${3}`;
    v8 = (v7 + v3);
    var v13 = (typeof v5 === "function" ? v5 : __missing)();
    var v6 = v13;
    return v8;
};
v1 = "world";
var v3 = `hello ${v1} x${3}`;
console.log(v3);
