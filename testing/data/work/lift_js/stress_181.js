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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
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
function area_1({w: v2, h: v4 = null} = {}) {
    var v5 = ([] * v4);
    return v5;
}
var v9 = area_1({ w: [], h: 2147483647 });
console.log(v9);
var v10 = null;
var v20 = 0;
for (; ; ) {
    var v17 = (v20 + v20);
    var v15 = (delete v17?.x);
    var v19 = (v15 < []);
    if (!v19) {
        break;
    }
    __write(2147483647);
}
var v14 = __clone(v15);
var v12 = v14;
var v13 = (new (__constructible(v12))());
v15 = (delete v17?.x);
var __assert_11 = class __assert_11 {
};
