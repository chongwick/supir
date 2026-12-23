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
    var v27 = 0;
    var v31 = (v27++);
    var v3 = (new Error(v31));
    throw v3;
}
catch (__e1) {
if ((typeof Error === "function" && __e1 instanceof Error)) {
    var v46 = __e1;
    var v7 = (typeof v46?.getMessage === "function" ? v46.getMessage() : null);
    console.log(v7);
    var v8 = null;
}
else {
    throw __e1;
}
}
finally {
    var v6 = null;
    throw v6;
    v27 = 0;
    __L28: while ((v27 < 6)) {
        v31 = (v27++);
        var v32 = 0;
        while ((v32 < true)) {
            if (v8) {
                break __L28;
                var v37 = (v32 == 2);
                if (v37) {
                    continue __L28;
                }
            }
            var v45 = (v32++);
        }
        v46 = (v27++);
    }
    console.log(v27, v32);
    console.log("done");
}
