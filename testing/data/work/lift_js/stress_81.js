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
var v34 = null;
var v29 = null;
var v37 = null;
function twice_14() {
    var v16 = null;
    var v21 = null;
    return v21;
    if (twice_14) {
    }
}
var v1 = 0;
var v5 = (v6) => {
    var v42 = (v37 % 2);
    if (v42) {
        return;
    }
    var v20 = (v21) => {
        var v22 = (v21 * v29);
        return v22;
    };
    var v21 = null;
    var v22 = (v21 * v29);
    v1 = (v22 + v34);
};
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
var v20 = (v21) => {
    var v22 = (v21 * v29);
    return v22;
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
v29 = null;
console.log(null);
v34 = null;
var v35 = 0;
v37 = 0;
for (; (v37 < 1); (v37++)) {
    v35 ??= v37;
}
console.log(v35);
