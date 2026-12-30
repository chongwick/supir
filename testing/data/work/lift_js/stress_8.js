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
function* gen_1() {
    var v3 = (yield 1);
    var v5 = (yield ["key", v3]);
    var v102 = [1, 2];
    var v105 = [3];
    var v106 = ({"a": v102, "b": v105});
    for (var __entry107 of __entries(v106)) {
        var v108 = __entry107[0];
        var v109 = __entry107[1];
        var v23 = (12 - 5);
        console.log(v23);
        var v24 = null;
        var v111 = null;
        v111 += 1;
        __write(v24, v111);
        var v113 = (v111 == 2);
        if (v113) {
            continue;
        }
    }
    var v7 = [2];
    var v8 = (yield* v7);
}
var v9 = gen_1();
for (var v11 of __values(v9)) {
    console.log(v11);
}
var v109 = null;
for (var __entry110 of __entries(v109)) {
    var v111 = __entry110[1];
    try {
    v111 += 1;
    } finally {
        __write_back(v109, __entry110[0], v111);
    }
}
