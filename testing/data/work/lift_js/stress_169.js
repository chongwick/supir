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
var v11 = null;
async function prototype() {
    var v15 = (-0);
    console.log(v15);
    var v23 = null;
    return v23;
}
var v1 = (-Infinity);
var v17 = () => {
    v2 = function (v4) {
        v1 = (v11 + v4);
        return v1;
        var v15 = 0;
        var v22 = prototype();
        console.log(v15);
        var v23 = null;
    };
    var v15 = 0;
    return v15;
};
v2 = null;
var v7 = (v1 < 5);
if (v7) {
    var v22 = prototype();
    var v4 = null;
    var v9 = v22(v4);
}
var v12 = v2(v4);
console.log(v12);
console.log(v1);
v11 = null;
