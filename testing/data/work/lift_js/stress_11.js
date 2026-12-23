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
function __missing() {
    return null;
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
function fact_13(v15 = 5) {
    var v17 = null;
    var v22 = (v15 - 1);
    var v23 = fact_13(v22);
    v17 = (v15 * v23);
    return v17;
}
var v4 = [fact_13, 2147483647, 3];
var v5 = null;
while (true) {
    var v15 = null;
    var v22 = (v15 - 1);
    v5 = (typeof v22?.shift === "function" ? v22.shift() : null);
    var v6 = v5;
    if (v6) {
        var v8 = (v5 < 3);
    }
    if (!v8) {
        break;
    }
    var v34 = (v36) => {
        var v33 = 0;
        v33 += v36;
        if (0) {
            var v41 = v5(v36);
        }
        return v33;
    };
    var v44 = v34(2);
    var v16 = (v15 <= v44);
    if (v16) {
        var v17 = 1;
    }
    console.log(v5);
    var v27 = fact_13(6);
    var v31 = (typeof strlen === "function" ? strlen : __missing)("builtin");
    var v29 = __assert(v31, 720);
    __write(v31);
}
