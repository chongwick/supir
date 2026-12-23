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
var v10 = ({"a": 1, "b": 2});
for (var __entry11 of __entries(v5)) {
    var v12 = __entry11[1];
    try {
    v12 *= 10;
    var v16 = (v12 == 20);
    if (v16) {
        continue;
    }
    var v20 = (v12 == 30);
    if (v20) {
        break;
    }
    } finally {
        __write_back(v5, __entry11[0], v12);
    }
}
var v23 = (typeof JSON === "undefined" ? undefined : JSON);
var v24 = (typeof v23?.stringify === "function" ? v23.stringify(v5) : null);
console.log(v24);
for (var __entry26 of __entries(v10)) {
    v12 = __entry26[1];
    try {
    v12 *= 10;
    var v31 = (v12 == 20);
    if (v31) {
        continue;
    }
    var v35 = (v12 == 30);
    if (v35) {
        break;
    }
    } finally {
        __write_back(v10, __entry26[0], v12);
    }
}
var v38 = (typeof JSON === "undefined" ? undefined : JSON);
var v39 = (typeof v38?.stringify === "function" ? v38.stringify(v10) : null);
console.log(v39);
