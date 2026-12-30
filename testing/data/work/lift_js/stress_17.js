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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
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
function area_1({w: v2, h: v4 = 2} = {}) {
    var v5 = (v2 * v4);
    return v5;
    var v19 = [1, 2];
    var v22 = [3];
    var v23 = ({"a": v19, "b": v22});
}
var v9 = area_1({ w: 3, h: Number.MAX_VALUE });
console.log(v9);
var Point_11 = class Point_11 {
};
var v19 = [1, 2];
var v22 = [3];
var v23 = ({"a": v19, "b": v22});
for (var __entry24 of __entries(v23)) {
    var v25 = __entry24[0];
    var v26 = __entry24[1];
    var v28 = null;
    var v30 = (v28 == v23);
    if (v30) {
        continue;
    }
    for (var __entry27 of __entries(v26)) {
        v28 = __entry27[1];
        try {
        v28 |= 1;
        } finally {
            __write_back(v26, __entry27[0], v28);
        }
    }
    console.log(v25, v28);
}
var v12 = Point_11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v15 = (delete v14?.x);
