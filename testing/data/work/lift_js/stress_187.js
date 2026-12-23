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
var v2 = null;
function late(v7, ...v8) {
    function inner() {
        var v10 = (v7 + v2);
        return v10;
    }
    var v12 = inner();
    return v12;
}
var v4 = late(1);
console.log(v4);
v2 = 10;
var v16 = [1, 2];
var v17 = v16.map(late);
console.log(v17);
var v7 = null;
var v28 = [v7];
var v29 = v28;
var v20 = late(...v29);
console.log(v20);
function* gen_22() {
    var v24 = (yield (-2147483648));
    var v26 = (yield [2, 1]);
    var v7 = null;
    var v28 = [v7];
    var v29 = (yield* v28);
}
for (var v32 of __values(v29)) {
    console.log(v32);
}
