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
function fact_1(v3 = 5) {
    var v6 = null;
    return v6;
}
var v16 = fact_1(6);
var v20 = (typeof strlen === "function" ? strlen : __missing)(Infinity);
console.log(v20);
var v21 = null;
var v32 = __assert(v16, v21);
var v6 = null;
var v5 = (v6 <= "A".repeat(65536));
if (v5) {
    v6 = 1;
}
else {
    v6 = ((-0) * v21);
}
