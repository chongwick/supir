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
try {
    throw "c";
}
catch (__e1) {
if ((typeof Error === "function" && __e1 instanceof Error)) {
    var v6 = __e1;
    var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
    console.log(v7);
    var v48 = [1, 2];
    var v51 = [3];
    var v52 = ({5: v48, 1: v51});
    for (var __entry53 of __entries(v52)) {
        var v54 = __entry53[0];
        var v55 = __entry53[1];
        var v57 = null;
        v57 += 1;
        console.log(v54, v57);
    }
    throw v6;
}
else {
    throw __e1;
}
}
finally {
    for (var __entry56 of __entries(v55)) {
        v57 = __entry56[1];
        try {
        var v59 = (v57 == NaN);
        if (v59) {
            continue;
        }
        v57 += 1;
        } finally {
            __write_back(v55, __entry56[0], v57);
        }
    }
    console.log("done");
}
