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
var v11 = null;
var v1 = 0;
var v2 = 0;
while ((v2 < (v11 = "again"))) {
    try {
        var v7 = (++v1);
        var v31 = (0 < (-2147483648));
        if (v31) {
            var v24 = (-0);
            var v43 = (v24++);
            console.log(v43);
            var v22 = null;
            if (v22) {
                continue;
                var v9 = (v1 < 3);
                if (v9) {
                    var v12 = (new Error(v11));
                    throw v12;
                }
            }
            var v34 = (new Error("again"));
            throw v34;
            var v40 = (0 == 4);
            if (v40) {
                continue;
            }
            try {
                var v23 = 0;
                var v29 = (++v23);
                continue;
            }
            catch (__e28) {
                var v46 = __e28;
            }
        }
    }
    catch (__e6) {
    if ((typeof Error === "function" && __e6 instanceof Error)) {
        var v15 = __e6;
        continue;
    }
    else {
        throw __e6;
    }
    }
    var v21 = (v2++);
}
v24 = (-0);
v43 = (v24++);
console.log(v43);
v22 = null;
