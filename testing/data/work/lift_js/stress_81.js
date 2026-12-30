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
try {
    function twice_60() {
        var v62 = null;
        return null;
    }
    var v3 = (new Error("boom"));
    throw v3;
}
catch (__e1) {
if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    var v6 = __e1;
    throw v6;
}
else if ((typeof Error === "function" && __e1 instanceof Error)) {
    v6 = __e1;
    var v7 = (typeof v6?.__assert === "function" ? v6.__assert() : null);
    console.log(v7);
}
else {
    throw __e1;
}
}
finally {
    console.log("done");
}
function fact_15(v17 = 5) {
    var v36 = null;
    var v19 = null;
    v36 = (v38) => {
        var v35 = 0;
        v35 += v38;
        var v41 = (v35 < 5);
        if (v41) {
            var v43 = v36(v38);
        }
        return v35;
    };
    var v46 = v36(2);
    var v18 = (v17 <= v46);
    if (v18) {
        v19 = 1;
    }
    else {
        var v66 = (v67) => {
            var v68 = (0 * 0);
            return v68;
        };
        var v24 = (v17 - 5);
        var v25 = fact_15(v24);
        v19 = (v17 * v25);
    }
    return v19;
}
