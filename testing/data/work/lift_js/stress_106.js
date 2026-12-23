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
function twice_14() {
    var v16 = null;
    var v6 = null;
    var v8 = (v6 == 2);
    if (v8) {
    }
    return null;
}
var v1 = 0;
var v5 = (v6) => {
    var v87 = null;
    var v36 = null;
    var v35 = null;
    do {
        var v121 = 5;
        v121 -= 1;
    } while (((v87 = ((v35 = 12) ?? (v36 = 5))) > 0));
    v1 += v6;
};
var v4 = [1, 2, 3, 4];
var v13 = (typeof v4?.each === "function" ? v4.each(v5) : null);
var v20 = (v21) => {
    var v22 = (v21 * v1);
    return v22;
    var v121 = 5;
    console.log(v121);
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
var v33 = null;
var v34 = null;
