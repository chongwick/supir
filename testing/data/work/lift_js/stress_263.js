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
var v6 = null;
var v8 = null;
var v1 = 5;
var v14 = [null];
var v15 = v14;
for (var v18 of __values(v15)) {
    do {
        v1 -= 1;
        function* empty_3f__8() {
            var v1 = 5;
            v1 -= 1;
            var v8 = 0;
            var v6 = (v1 > v8);
            var v10 = (yield* v6);
            var v11 = (-Infinity);
            var v12 = (yield [v11, v10]);
            var v14 = [null];
            var v15 = (yield* v14);
        }
    } while ((v6 = (v1 > (v8 = 0))));
    console.log(v18);
}
console.log(v1);
var v11 = null;
