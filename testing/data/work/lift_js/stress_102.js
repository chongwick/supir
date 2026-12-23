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
var v6 = "a";
var v4 = [1, 2];
var v7 = [v6];
var v8 = ({[v6]: v4, "b": v7});
__L9: for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    var v13 = null;
    v13 += 1;
    for (var __entry12 of __entries(v13)) {
        v13 = __entry12[1];
        try {
        var v24 = 2;
        v24 = [v24, v24, v24];
        var v25 = (typeof v24?.shift === "function" ? v24.shift() : null);
        if (v25) {
            continue __L9;
            var v28 = v25;
            if (v28) {
                v28 = (v25 < 3);
            }
        }
        v13 += 1;
        } finally {
            __write_back(v13, __entry12[0], v13);
        }
    }
    console.log(v10, v10);
}
