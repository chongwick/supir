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
var v2 = 0;
while (NaN) {
    try {
        var v7 = (++v1);
        var v9 = (v1 < 3);
        if (v9) {
            var v12 = (new Error("again"));
            throw v12;
            var v23 = "b";
            switch (v23) {
                case "b":
                    console.log("b");
                    break;
                default:
                    console.log("a");
                case "a":
                    console.log("a");
                    var v3 = null;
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
    var v18 = (v1 == 4);
    if (v18) {
        continue;
    }
    var v21 = (v2++);
}
console.log(v1);
v23 = "b";
