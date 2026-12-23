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
var v35 = null;
var v68 = null;
var v53 = null;
var v22 = null;
var v4 = [1, 2147483647];
var v7 = [3];
var v8 = ({"a": v4, "b": v7});
var v58 = (0 == 2);
if (v58) {
}
__L9: for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    while (((v22 = []) < 10)) {
        var v54 = [1, 2, 3, 4];
        var v13 = null;
        var v15 = (v13 == 0);
        var v63 = (typeof v54?.each === "function" ? v54.each(v15) : null);
        var v21 = 0;
        v21 += v63;
        if (v15) {
            continue __L9;
        }
        var v27 = v21;
        var v28 = (v22++);
        while ((v68 = ((v53 = 0) < 3))) {
            try {
                var v64 = 0;
                var v70 = (++v64);
                var v72 = (v64 < 3);
                if (v72) {
                    var v75 = (new Error("again"));
                    throw v75;
                }
            }
            catch (__e69) {
            if ((typeof Error === "function" && __e69 instanceof Error)) {
                var v78 = __e69;
                continue;
            }
            else {
                throw __e69;
            }
            }
            var v81 = (0 == 4);
            if (v81) {
                continue;
            }
            var v84 = (v53++);
        }
    }
    while (((v35 = 0) < (v68 = (v53 < 3)))) {
        var v45 = (0 > 2);
        if (v45) {
            break __L9;
        }
        var v48 = (v35++);
    }
    console.log(v10, v13);
    var v40 = (v35 == 2);
    if (v40) {
        continue;
        for (var __entry12 of __entries(v11)) {
            v13 = __entry12[1];
            try {
            var v55 = (v56) => {
                var v51 = 0;
                v51 += v56;
            };
            v13 += 1;
            } finally {
                __write_back(v11, __entry12[0], v13);
            }
        }
    }
}
