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
function twice_24() {
    var v26 = null;
    return null;
}
var v1 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    v4 += 5;
    v2 = v4;
    return 1;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v2);
var v11 = 0;
var v15 = (v16) => {
    var v30 = (v31) => {
        var v32 = (v31 * v11);
        return v32;
    };
    var v18 = (v30 == 2);
    if (v18) {
        return 0;
    }
    var v40 = (v11 + v16);
};
var v23 = (typeof null?.each === "function" ? null.each(v15) : null);
var v30 = (v31) => {
    var v32 = (v31 * v11);
    return v32;
};
var v34 = twice_24(v30);
console.log(v34);
console.log("ok?");
var v38 = /^a.*z$/ms;
console.log(v38);
console.log(null);
var v44 = null;
