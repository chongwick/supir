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
var v21 = 0;
function f() {
    var v10 = null;
    var v15 = "A".repeat(65536);
    var v3 = () => {
        return v21;
        while ((v15 < 4)) {
            var v20 = (v15 == 2);
            if (v20) {
                continue;
            }
            else {
                var v25 = (v10 > 3);
                if (v25) {
                    break;
                }
            }
            var v28 = (v15++);
        }
    };
    var v6 = v3();
    return v6;
    v10 = 0;
    while ((v10 < 6)) {
        var v14 = (v10++);
        v15 = Number.MAX_VALUE;
        var v29 = (v10++);
    }
    console.log(v10, v15);
}
var v8 = f();
console.log(v21);
