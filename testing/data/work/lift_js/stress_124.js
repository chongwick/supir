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
async function __proto__() {
    var v7 = null;
    var v8 = null;
    var v10 = (v7 + v8);
    return v10;
}
function* gen_53() {
    var v55 = (yield 1);
    var v57 = (yield ["key", v55]);
    var v59 = [2];
    var v60 = (yield* v59);
}
function late(v7, ...v8) {
    var v61 = gen_53();
    for (var v63 of __values(v61)) {
        console.log(v63);
    }
    var Base_22 = class Base_22 {
        static hello() {
            return "hi";
        }
    };
    var v12 = __proto__();
    return v12;
}
var v2 = null;
var v4 = late(1);
console.log(v4);
v2 = 10;
var v14 = (-2147483648);
var v16 = [v14, 2];
var v17 = v16.map(late);
console.log(v17);
var v20 = late(...v16);
__write(v20);
