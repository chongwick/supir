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
var v33 = null;
var v28 = null;
var v1 = 0;
var v2 = null;
var v17 = (new Error("boom"));
var v12 = v2(v17);
console.log(v12);
var v32 = null;
v2 = async function* (v4) {
    v1 += v32;
    console.log(2);
    v28 = null;
    return v4;
};
var v30 = 0;
v30 += 2;
console.log(v30);
try {
    throw v17;
    v30 = 0;
    for (; (v33 = 2); v30 += v33) {
        console.log(v30);
    }
}
catch (__e15) {
if ((typeof Error === "function" && __e15 instanceof Error)) {
    v28 = __e15;
    var v4 = null;
    var v21 = (typeof v4?.getMessage === "function" ? v4.getMessage() : null);
    console.log(v21);
    var v7 = (v1 < 5);
    if (v7) {
        var v9 = v2(v4);
    }
    var v20 = null;
    throw v20;
}
else {
    throw __e15;
}
}
