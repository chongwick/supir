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
var v15 = null;
try {
    var v19 = (v20) => {
        v15 += v20;
        var v22 = (v20 == 2);
        if (v22) {
            return 0;
        }
    };
    var v3 = (new Error(Number.MAX_VALUE));
    throw v3;
}
catch (__e1) {
if ((typeof Error === "function" && __e1 instanceof Error)) {
    var v6 = __e1;
    console.log("done");
    var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
    console.log(v7);
}
else if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    v6 = __e1;
    throw v6;
    v15 = 0;
    var v27 = (typeof null?.each === "function" ? null.each(v19) : null);
    function twice_28() {
        var v30 = null;
        return "f";
    }
    var v34 = (v35) => {
        var v36 = (v35 * v15);
        return v36;
    };
    var v38 = twice_28(v34);
    console.log(v38);
    console.log("ok?");
    var v42 = /^a.*z$/ms;
    console.log(v42);
    console.log(null);
    var v48 = null;
}
else {
    throw __e1;
}
}
