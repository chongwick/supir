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
while ((v2 < 3)) {
    continue;
    var v18 = (!v1 !== !4);
    if (v18) {
        try {
            var v7 = (++v1);
            console.log(Number.MAX_VALUE);
            var v36 = null;
            var v9 = (v36 < 3);
            if (v9) {
                var v15 = null;
                switch ("b") {
                    default:
                    case v15:
                        var v31 = "b";
                        console.log(v31);
                        var v32 = null;
                        break;
                }
                throw 3;
            }
        }
        catch (__e6) {
            var v38 = __e6;
        }
        continue;
        console.log(v32);
    }
    var v21 = (v2++);
}
console.log(v1);
