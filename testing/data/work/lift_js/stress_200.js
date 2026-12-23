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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v11 = null;
var v49 = [false, "k"];
console.log(v49);
var v71 = (v11 != null);
var v72 = (v4 != null);
var v73 = (v71 && v72);
var v74 = (0 != null);
var v17 = (v73 && v74);
__write(v17);
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
console.log("zz");
var v27 = null;
console.log(null);
var v31 = null;
console.log("__FILE__");
try {
    console.log("done");
    var v57 = (new Error("boom"));
    throw v57;
}
catch (__e55) {
if ((typeof Error === "function" && __e55 instanceof Error)) {
    var v60 = __e55;
    var v61 = (typeof v60?.getMessage === "function" ? v60.getMessage() : null);
    console.log(v61);
}
else if ((typeof TypeError === "function" && __e55 instanceof TypeError) || (typeof RangeError === "function" && __e55 instanceof RangeError)) {
    v60 = __e55;
    throw v60;
}
else {
    throw __e55;
}
}
