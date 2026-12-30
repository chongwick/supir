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
var v28 = null;
var v18 = null;
var v1 = 5;
do {
    v1 -= 1;
    var v20 = null;
    var v22 = (v20 == v1);
    if (v22) {
        continue;
    }
    var v29 = (v31) => {
        for (var __entry19 of __entries(v18)) {
            v20 = __entry19[1];
            try {
            v20 += 3;
            } finally {
                __write_back(v18, __entry19[0], v20);
            }
        }
        var v14 = [3];
        v28 = (v14 + v31);
        return v28;
    };
} while ((v1 > 0));
console.log(v1);
var v7 = null;
v28 = 0;
v29 = "A".repeat(65536);
console.log(v7);
var v34 = (v28 < 5);
if (v34) {
    var v31 = null;
    var v36 = v29(v31);
    var v11 = [1, 2];
    var v15 = ({"a": v11, [v1]: 5});
    for (var __entry16 of __entries(v15)) {
        var v17 = __entry16[0];
        v18 = __entry16[1];
        console.log(v17, v20);
    }
}
console.log(v28);
