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
var v1 = NaN;
console.log(v1);
console.log(0, 2147483647, 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, null);
console.log(2147483647);
var v49 = null;
var v51 = (v49 == "text\n\"q\" $x #{y}");
if (v51) {
    var v47 = null;
    for (var __entry48 of __entries(v47)) {
        v49 = __entry48[1];
        try {
        v49 += 1;
        } finally {
            __write_back(v47, __entry48[0], v49);
        }
    }
}
var v29 = 2147483647;
var v30 = (-2147483648);
var v31 = Number.MAX_VALUE;
var v32 = Number.EPSILON;
var v33 = (-Infinity);
var v3 = 0;
for (; (v3 < 20); (v3++)) {
    var v8 = (1 % 2);
    if (v8) {
        continue;
    }
    v1 += v3;
}
var v34 = "";
var v35 = "A".repeat(65536);
var v36 = [];
