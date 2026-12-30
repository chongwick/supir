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
var v4 = [1, 2];
var v7 = [3];
var v8 = ({"a": v4, "b": v7});
__L9: for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    for (var __entry12 of __entries(v11)) {
        var v13 = __entry12[1];
        try {
        try {
            var v36 = 0;
            var v43 = (v36 % 3);
            switch (v43) {
                case 0:
                    continue;
                default:
                    var v35 = [];
                    var v49 = __push((v35 ??= []), v36);
            }
        }
        catch (__e41) {
            var v56 = __e41;
        }
        var v15 = (v13 == v13);
        if (v15) {
            continue __L9;
        }
        v13 += 1;
        } finally {
            __write_back(v11, __entry12[0], v13);
        }
    }
    console.log(v10, v13);
    v35 = [];
    v36 = 0;
    while ((v36 < 9)) {
        var v40 = (++v36);
        break;
        var v53 = (v36++);
    }
    console.log(v35);
}
