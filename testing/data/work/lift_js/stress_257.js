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
function inner() {
    var v31 = null;
    var v34 = (v31 + 10);
    return v34;
}
function* gen() {
    var v36 = inner();
    var v3 = (yield v36);
    while (true) {
        var v16 = [1, 2, 3];
        var v17 = (typeof v16?.shift === "function" ? v16.shift() : null);
        var v20 = v17;
        if (v20) {
            v20 = (v17 < 3);
        }
        if (!v20) {
            break;
        }
        var v9 = gen();
        var v7 = [v9];
        var v8 = (yield* v7);
        console.log(v8);
    }
    var v5 = (yield [1, v3]);
    v9 = gen();
    v7 = [v9];
    v8 = (yield* v7);
    for (var v11 of __values(v9)) {
        function static__25(v31, ...v32) {
            return v36;
        }
        console.log(v11);
    }
}
