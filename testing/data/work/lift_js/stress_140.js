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
var v24 = Number.MAX_VALUE;
for (var __entry12 of __entries(v24)) {
    var v13 = __entry12[1];
    try {
    var v15 = (v13 == 2);
    if (v15) {
        continue;
    }
    v13 ||= 1;
    var v21 = 0;
    var v22 = 0;
    while ((v22 < v22)) {
        v21 += v22;
        var v27 = v21;
        var v3 = (v22++);
    }
    console.log(v21, v27);
    } finally {
        __write_back(v24, __entry12[0], v13);
    }
}
var v4 = [1, v3];
var v7 = [3];
var v8 = ({"a": v4, [Infinity]: v7});
for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    __write(v10, v11);
}
