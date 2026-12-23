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
try {
    var v16 = (new Error(""));
    throw v16;
}
catch (__e1) {
if ((typeof TypeError === "function" && __e1 instanceof TypeError) || (typeof RangeError === "function" && __e1 instanceof RangeError)) {
    var v6 = __e1;
    throw v6;
    function late(v33, ...v34) {
        var v17 = 0;
        for (; ; (v17++)) {
            var v15 = ("boom" + v17);
            var v42 = [1, v15];
            var v19 = (String(v17) + String(v42));
            if (!v19) {
                break;
            }
            v15 = ("boom" + v17);
            var v7 = (typeof v19?.getMessage === "function" ? v19.getMessage() : null);
            console.log(v7);
            var v46 = late(...v42);
            var v22 = (v17 % v46);
            if (v22) {
                continue;
            }
        }
        function inner() {
            var v36 = (v6 + (-0));
            return v36;
        }
        v42 = [1, v15];
        __write(v42);
        var v47 = null;
        return v47;
    }
}
else {
    throw __e1;
}
}
finally {
    console.log((-0));
}
