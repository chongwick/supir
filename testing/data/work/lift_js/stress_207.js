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
var v42 = "";
var v3 = 2;
var v4 = [v3, v3];
var v5 = "b";
var v43 = "A".repeat(65536);
var v8 = ({[v42]: v4, [v5]: v43});
for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    var v13 = null;
    v13 += 1;
    console.log(v10, v13);
    var v15 = (v13 == 2);
    if (v15) {
        continue;
    }
}
var v30 = "\x00\xff";
var v38 = (-2147483648);
console.log(0, (-7), 9223372036854775807, 1.5, v5, Infinity, null, "text\n\"q\" $x #{y}", v3, v30, true, false, v38);
console.log("A".repeat(65536));
var v37 = 2147483647;
for (var __entry12 of __entries(v11)) {
    v13 = __entry12[1];
    try {
    v13 += 1;
    } finally {
        __write_back(v11, __entry12[0], v13);
    }
}
var v39 = Number.MAX_VALUE;
var v40 = Number.EPSILON;
var v41 = (-Infinity);
var v44 = 2147483647;
