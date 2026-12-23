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
var v6 = null;
var v1 = 0;
__L2: while ((v11 = ((v6 = 0) == ""))) {
    var v41 = (v1++);
    var v26 = (v41++);
    var v5 = (v26++);
    __L7: while ((v6 < 4)) {
        var v22 = 0;
        var v37 = (v22 > 3);
        if (v37) {
            break __L2;
        }
        if (v11) {
            continue __L2;
            while ((v22 < 6)) {
                var v27 = 0;
            }
        }
        else {
            var v16 = (v1 > 3);
            if (v16) {
                break __L2;
            }
            while (v37) {
                if (v1) {
                    continue __L7;
                }
                var v40 = (--v27);
            }
        }
        var v19 = (v6++);
    }
    var v20 = (v1--);
}
console.log(v1, v6);
