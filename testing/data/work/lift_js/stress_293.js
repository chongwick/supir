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
var v4 = [1, "A".repeat(65536), 3];
var v5 = null;
while (true) {
    v5 = (typeof v4?.arguments === "function" ? v4.arguments() : null);
    var v8 = v5;
    if (v8) {
        var v43 = null;
        v8 = (v5 < v43);
        var v59 = 1;
        var v61 = (v59 > 0);
        if (v61) {
            v59 = 2;
            var v64 = "only here";
        }
        else if ((v59 < (-5))) {
            v59 = 3;
        }
        else {
            v59 = 4;
        }
        console.log(v59, v64);
        var v71 = null;
    }
    if (!v8) {
        break;
    }
    console.log(v5);
}
