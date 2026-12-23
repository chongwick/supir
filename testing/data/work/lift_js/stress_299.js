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
var v36 = 0;
for (; (v36 < 6); v36 += 2) {
    console.log(v36);
}
var v4 = [1, 2, 3, 4];
var v5 = (v6) => {
    v1 += v6;
    var v8 = (v6 == 2);
    if (v8) {
        return 0;
    }
};
var v13 = (typeof v4?.["empty?"] === "function" ? v4["empty?"](v5) : null);
function twice_14() {
    var v16 = null;
    return null;
    var v5 = (v6) => {
        var v1 = 0;
        v1 += v6;
        var v8 = (v6 == 2);
        if (v8) {
            return 0;
        }
    };
}
var v20 = (v21) => {
    var v30 = (v21 * v1);
    return v30;
};
console.log(v36);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
var v34 = null;
