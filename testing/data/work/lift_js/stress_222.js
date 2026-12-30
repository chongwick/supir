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
var v13 = (3 + 4);
var v4 = [1, 3, v13];
var v5 = null;
while (true) {
    v5 = (typeof v4?.["save!"] === "function" ? v4["save!"]() : null);
    var v8 = v4;
    if (!v8) {
        break;
    }
    if (v8) {
        v8 = (v4 < 3);
        while ((new Error("again"))) {
            try {
                var v19 = 0;
                var v25 = (++v19);
                if (v19) {
                    throw v5;
                }
            }
            catch (__e24) {
            if ((typeof Error === "function" && __e24 instanceof Error)) {
                var v33 = __e24;
                continue;
            }
            else {
                throw __e24;
            }
            }
            var v20 = "";
            var v39 = (v20++);
        }
    }
    var v36 = (v13 == null);
    if (v36) {
        continue;
    }
    console.log(v5);
}
