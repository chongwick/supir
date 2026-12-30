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
function* gen_1() {
    var v14 = null;
    var v7 = [2];
    var v8 = (yield* v7);
    var v3 = (yield v8);
    var v5 = (yield ["key", v3]);
    while (((v14 = 0) < 10)) {
        var v46 = [1, 2, 3, 4];
        var v47 = (v48) => {
            var v43 = 0;
            v43 += v48;
        };
        var v55 = (typeof v46?.each === "function" ? v46.each(v47) : null);
        var v13 = 0;
        v13 += v55;
        var v19 = v13;
        var v20 = (v14++);
    }
}
var v9 = gen_1();
for (var v11 of __values(v9)) {
    var v48 = null;
    var v50 = (v48 == 2);
    if (v50) {
        continue;
    }
    console.log(v11);
}
