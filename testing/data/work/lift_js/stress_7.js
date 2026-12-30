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
var v1 = true;
var v2 = null;
var v12 = v2(2);
console.log(v12);
var v13 = null;
console.log(v1);
var v14 = null;
function* gen_15() {
    var v17 = (yield 1);
    var v19 = (yield ["key", v17]);
    var v4 = null;
    var v1 = true;
    v1 += v4;
    var v22 = (yield* v1);
}
var v23 = gen_15();
for (var v25 of __values(v23)) {
    v2 = (v4) => {
        v1 += v4;
        var v7 = (v1 < 5);
        if (v7) {
            var v9 = v2(v14);
        }
        return v13;
    };
    var v17 = 1;
    var v19 = v17;
    console.log(v19);
}
