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
var v1 = 12;
var v2 = 5;
var v4 = v1;
v4 = (String(v4) + String(v2));
var v6 = (String(v1) + String(v2));
var v7 = [v1];
var v11 = ({"p": v1});
var v14 = JSON;
var v3 = (String(v1) + String(v2));
var v9 = (v7[0] += String(v2));
var v12 = (v11.p += String(v2));
var v13 = [v3, v4, v6, v9, v12];
var v15 = v14.stringify(v13);
console.log(v15);
