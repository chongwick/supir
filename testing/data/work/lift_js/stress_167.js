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
var v4 = [1, 2];
var v7 = ["b"];
var v8 = ({"a": v4, "b": v7});
for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    for (var __entry12 of __entries(v11)) {
        var v13 = __entry12[1];
        try {
        v13 += Number.MAX_VALUE;
        } finally {
            __write_back(v11, __entry12[0], v13);
        }
    }
    console.log(v10, v13);
}
var v24 = [3, 1, 2];
var v29 = ({"a": 1, "b": 2});
var v32 = ((v24 ??= [])[0] = 9);
var v34 = __push((v32 ??= []), 4);
var v37 = (v29[1] += 5);
var v41 = ((v29["c"] ??= {})["d"] = 7);
var v44 = [...__values(v24), 0];
var v46 = (delete v29?.["b"]);
var v48 = (v44?.[1]);
console.log(v48);
var v15 = (v13 == 2);
if (v15) {
}
var v50 = (v24 = undefined);
