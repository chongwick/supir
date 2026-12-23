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
var v3 = null;
var v13 = null;
var v2 = null;
var v15 = null;
var v12 = null;
var v14 = () => {
    v15 = v12;
    v15 /= (-Infinity);
    v13 = v2;
    return v15;
};
v15 = Number.EPSILON;
var v10 = `hello ${v15} x${6}`;
console.log(v10);
v2 = 0;
for (; (v2 << (v3 = 6)); v2 = (v15 + v7)) {
    console.log(v12);
    var v7 = null;
    v12 = 1;
    v13 = 2;
    console.log(v15, v12, v13);
}
