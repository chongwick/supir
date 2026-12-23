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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
var v9 = null;
function* gen_15() {
    var v17 = (yield "a");
    var v19 = (yield [false, v17]);
    console.log("a");
    var v6 = null;
    console.log(v6);
    var v14 = null;
    var v22 = (yield* v14);
}
var v23 = gen_15();
for (var v25 of __values(v23)) {
    console.log("b");
    var v10 = null;
    __write(v10);
}
var v17 = "a";
switch (Infinity) {
    case (v9 = "b"):
        console.log("a");
        var v6 = null;
    case v17:
        console.log(v9);
        v10 = null;
        break;
    default:
        console.log(v6);
        var v14 = null;
}
var v1 = Number.EPSILON;
