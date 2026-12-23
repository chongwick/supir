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
console.log(4);
try {
    var v3 = (new Exception("boom"));
    throw v3;
    var v20 = 0;
    var v15 = 0;
    var v30 = (v15 / 3);
    var v25 = (v20 ^ v30);
    if (v25) {
        var v39 = null;
        var v36 = (4 + v39);
        var v42 = (v36 < 5);
        if (v42) {
            var v37 = null;
            var v44 = v37(v39);
        }
    }
}
catch (__e1) {
    var v51 = __e1;
}
v30 = (v15 / 3);
throw v30;
if (v15) {
    while (((v3 = (new Exception("boom"))) < 6)) {
        var v19 = (v15++);
        v20 = 0;
        while (v20) {
            var v33 = (v20++);
        }
        var v34 = (v15++);
    }
}
console.log("done");
var v14 = null;
v15 = 0;
console.log(v15, v20);
