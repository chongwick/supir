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
var v1 = 0;
var v3 = 0;
for (; (v3 < 20); (v3++)) {
    v1 += v3;
}
console.log(v1);
var v18 = null;
var v19 = (typeof v18?.getMessage === "function" ? v18.getMessage() : null);
console.log(v19);
try {
    var v15 = (new Error("boom"));
    throw v15;
    var v30 = [1, Number.MAX_VALUE, 3];
    var v31 = (typeof v30?.shift === "function" ? v30.shift() : null);
    var v34 = v31;
    if (v34) {
        v34 = (v31 < 2);
    }
    v31 = null;
    while (true) {
        v31 = (typeof v30?.shift === "function" ? v30.shift() : null);
        v34 = v31;
        if (!v34) {
            break;
        }
        console.log(v31);
        var v8 = (v34 % 2);
        if (v8) {
            continue;
        }
    }
}
catch (__e13) {
    var v40 = __e13;
}
throw v18;
console.log("done");
