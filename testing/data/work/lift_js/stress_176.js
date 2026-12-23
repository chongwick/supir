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
var v2 = null;
async function* save_21_() {
    var v7 = null;
    var v10 = (v7 + v2);
    return v10;
}
v2 = null;
function late(v7, ...v8) {
    var v41 = null;
    return v2;
    var v34 = 1;
    v34 = 4;
    var v36 = (v34 > 0);
    if (v36) {
        v34 = 2;
        var v39 = "only here";
    }
    else if ((v34 < (v41 = null))) {
    }
    v34 = 3;
    console.log(v34, 0);
}
var v4 = late(1);
console.log(v4);
v2 = 10;
var v16 = [1, (-2147483648)];
var v17 = v16.map(late);
console.log(v17);
var v20 = late(save_21_);
console.log(v20);
