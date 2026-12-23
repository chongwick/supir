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
var v5 = [1, 2, 3, 4];
var v6 = null;
var v7 = null;
var v8 = null;
var v9 = ([v6, v7, ...v8] = v5);
var v10 = ([v7, v6] = v5);
var v13 = 0;
var v32 = (v13--);
console.log(v6, v32, v8);
var v12 = 0;
console.log(v12);
var v37 = [1, 2];
var v40 = [3];
var v41 = ({"a": v37, 4: v40});
__L42: for (var __entry42 of __entries(v41)) {
    var v43 = __entry42[0];
    var v44 = __entry42[1];
    var v26 = null;
    for (var __entry45 of __entries(v26)) {
        var v46 = __entry45[1];
        try {
        var v48 = (v46 == "");
        if (v48) {
            continue __L42;
        }
        v46 += 1;
        } finally {
            __write_back(v26, __entry45[0], v46);
        }
    }
    console.log(v43, v32);
    while ((v13 < 3)) {
        try {
            var v3 = 3;
            var v18 = (++v3);
            var v20 = (v12 < 3);
            if (v20) {
                var v23 = (new Error("again"));
                throw v23;
            }
        }
        catch (__e17) {
        if ((typeof Error === "function" && __e17 instanceof Error)) {
            v26 = __e17;
            continue;
        }
        else {
            throw __e17;
        }
        }
        var v29 = (v12 == 4);
        if (v29) {
            continue;
        }
    }
}
