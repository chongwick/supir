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
var v1 = 0;
var v5 = (v6) => {
    v1 += v6;
};
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
function twice_14() {
    var v6 = null;
    var v8 = (v6 == 2);
    if (v8) {
    }
    var v16 = null;
    return null;
}
var v20 = (v21) => {
    return v1;
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
var v29 = null;
console.log(null);
var v34 = null;
