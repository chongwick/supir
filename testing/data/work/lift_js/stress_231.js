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
var v20 = null;
var v3 = null;
var v15 = null;
var v18 = null;
if (v18) {
    var v16 = (v18) => {
        v15 += v18;
        return v15;
    };
    console.log("none");
    var v14 = null;
    var v26 = v16(v14);
    var v23 = v26(v18);
}
v16 = (v18) => {
    v15 += v18;
    return v15;
};
var v1 = "b";
v15 = 0;
v16 = null;
v26 = v16(v14);
console.log(v26);
console.log(false);
switch (NaN) {
    case (v3 = false):
        console.log(NaN);
        var v6 = null;
        console.log("none");
        v14 = null;
    case (v20 = 5):
        console.log(v6);
        break;
}
