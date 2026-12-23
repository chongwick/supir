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
function __write_back(target, key, value) {
    if (target instanceof Map) {
        target.set(key, value);
    } else if (Array.isArray(target) || typeof target === "object" && target !== null
            && typeof target[Symbol.iterator] !== "function") {
        target[key] = value;
    }
}
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
function* __entries(value) {
    if (value === null || value === undefined) {
        return;
    }
    if (value instanceof Map) {
        yield* value.entries();
    } else if (typeof value[Symbol.iterator] === "function") {
        var index = 0;
        for (var item of value) {
            yield [index++, item];
        }
    } else {
        yield* Object.entries(value);
    }
}
var v7 = [null];
var v2 = ({"a": 2, "b": v7});
var v21 = "now a string";
for (var __entry9 of __entries(v21)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    var v13 = null;
    var v15 = __cmp(v13, v2);
    if (v15) {
        continue;
    }
    for (var __entry12 of __entries(v11)) {
        v13 = __entry12[1];
        try {
        v13 = (v15 + "b");
        v21 = "";
        var v22 = v21;
        v21 += 4;
        v21 = "now a string";
        console.log("a", v21);
        var v16 = null;
        } finally {
            __write_back(v11, __entry12[0], v13);
        }
    }
    console.log(v2, null);
}
