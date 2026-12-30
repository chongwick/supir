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
var v42 = null;
var v24 = [];
var v20 = Number.EPSILON;
__write(Infinity);
var v50 = null;
console.log(0, v42, 9223372036854775807, 1.5, 2, v24, Infinity, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", v20, v42, false, v50);
console.log(1208925819614629174706176n);
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
try {
    while (true) {
        var v21 = (-Infinity);
        var v28 = [v21, 2, 3];
        var v29 = (typeof v28?.arguments === "function" ? v28.arguments() : null);
        var v23 = "A".repeat(65536);
        var v32 = v23;
        var v43 = (typeof v42?.getMessage === "function" ? v42.getMessage() : null);
        if (v43) {
            v32 = (v29 < Infinity);
        }
        if (!v32) {
            break;
        }
        console.log(v18);
    }
    v43 = (typeof v42?.getMessage === "function" ? v42.getMessage() : null);
    console.log(v43);
    throw v42;
    throw (-0);
}
catch (__e37) {
    var v52 = __e37;
}
v21 = (-Infinity);
var v22 = "";
v23 = "A".repeat(65536);
