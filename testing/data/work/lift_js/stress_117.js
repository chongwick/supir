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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
var v13 = null;
var v10 = null;
var v1 = 0;
var v3 = 0;
for (; (v3 < 20); (v10 = (v3++))) {
    var v8 = (v3 % 3);
    if (v8) {
        continue;
    }
    v1 += v3;
}
__L14: while (((v13 = 0) < 6)) {
    var v17 = (v13++);
    var v18 = 0;
    while (__cmp(v18, 4)) {
        var v23 = (v18 == 2);
        if (v23) {
            continue __L14;
        }
        else {
            var v28 = (v13 > v10);
            if (v28) {
                break __L14;
            }
        }
        var v31 = (v18++);
    }
    var v32 = (v13++);
}
console.log(v1);
