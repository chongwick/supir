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
var v4 = [3, 1, 2];
var v9 = ({"a": 1, "b": []});
var v12 = ((v4 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v34 = [1, 2];
var v37 = [3];
var v38 = ({"a": v34, "b": v37});
for (var __entry39 of __entries(v38)) {
    var v40 = __entry39[0];
    var v41 = __entry39[1];
    var v43 = null;
    v43 += 1;
    console.log(v40, v43);
}
var v24 = [...__values(v4), 0];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
for (var __entry42 of __entries(v41)) {
    v43 = __entry42[1];
    try {
    var v45 = (v43 == 2);
    if (v45) {
        continue;
    }
    v43 += 1;
    } finally {
        __write_back(v41, __entry42[0], v43);
    }
}
var v30 = (v4 = undefined);
