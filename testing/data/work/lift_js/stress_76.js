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
var v1 = 0;
var v2 = 0;
__L3: while (true) {
    var v7 = v1;
    console.log(v1, v7);
    var v9 = null;
    if (!v9) {
        break;
    }
    v1 += v2;
    var v13 = [1, 2];
    var v16 = [3];
    var v17 = ({"a": v13, "b": v16});
    for (var __entry18 of __entries(v17)) {
        var v19 = __entry18[0];
        var v20 = __entry18[1];
        var v24 = (v19 == false);
        if (v24) {
            continue __L3;
        }
        for (var __entry21 of __entries(v20)) {
            var v22 = __entry21[1];
            try {
            v22 += 1;
            } finally {
                __write_back(v20, __entry21[0], v22);
            }
        }
        console.log(v1, v7);
    }
    var v8 = (v22++);
}
console.log(v1, v7);
v9 = null;
v13 = [1, 2];
v16 = [3];
v17 = ({"a": v13, "b": v16});
