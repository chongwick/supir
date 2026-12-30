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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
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
var v1 = [];
var v2 = 0;
while ((v2 < 9)) {
    var v6 = (++v2);
    try {
        var v8 = 3;
        var v9 = (v2 % v8);
        switch (v9) {
            case 0:
                continue;
            default:
                var v15 = __push((v1 ??= []), v2);
        }
        var v24 = [1, v2];
        var v27 = [3];
        var v28 = ({"a": v24, "b": v27});
        __L29: for (var __entry29 of __entries(v28)) {
            var v30 = __entry29[0];
            var v31 = __entry29[1];
            for (var __entry32 of __entries(v31)) {
                var v33 = __entry32[1];
                try {
                if ("b") {
                    continue __L29;
                }
                v33 += 1;
                } finally {
                    __write_back(v31, __entry32[0], v33);
                }
            }
            console.log(v30, v33);
        }
    }
    catch (__e7) {
        var v17 = __e7;
        break;
    }
    var v19 = (v2++);
}
console.log(v1);
