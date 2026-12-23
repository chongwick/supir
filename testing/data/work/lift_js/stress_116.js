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
var v25 = null;
console.log("done");
var v15 = 0;
var v6 = null;
var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
console.log(v7);
var v20 = 0;
var v30 = (v15 > v20);
if (v30) {
    __L16: while (((v25 = (v20 == 2)) < 6)) {
        var v19 = (v15++);
        while ((v20 < 4)) {
            try {
                var v3 = (new Error("boom"));
                throw v3;
                throw v6;
            }
            catch (__e1) {
                var v37 = __e1;
            }
            if (v25) {
                continue __L16;
            }
            else {
            }
            var v33 = (v20++);
        }
        var v34 = (++v15);
    }
}
console.log(v15, v20);
