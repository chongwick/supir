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
var v16 = null;
var v1 = 0;
var v2 = 0;
var v47 = (-Infinity);
console.log(v47);
var v23 = null;
var v42 = Number.MAX_VALUE;
var v7 = v42;
console.log(1.5, v7);
console.log(0, (-7), 9223372036854775807, "text\n\"q\" $x #{y}", (-0), null, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, null);
console.log(1208925819614629174706176n);
var v40 = 2147483647;
var v41 = (-2147483648);
var v43 = Number.EPSILON;
var v44 = (-Infinity);
var v45 = "";
while ((v2 < v23)) {
    v1 += v2;
    var v10 = "b";
    switch (v10) {
        case (v16 = "b"):
            __write("b");
            break;
            __write("a");
    }
    var v8 = (v2++);
}
var v46 = "A".repeat(65536);
