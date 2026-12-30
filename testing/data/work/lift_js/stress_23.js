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
function __missing() {
    return null;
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
var v1 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    var v23 = null;
    var v25 = (v23 == (-Infinity));
    v4 += v25;
    v2 = v23;
    return v4;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v2);
function fact_31(v33 = 5) {
    var v52 = null;
    var v35 = null;
    var v14 = [1, 2];
    var v17 = [3];
    var v18 = ({"a": v14, "b": v17});
    for (var __entry22 of __entries(v18)) {
        var v23 = __entry22[1];
        try {
        if (720) {
            continue;
        }
        v23 += 1;
        } finally {
            __write_back(v18, __entry22[0], v23);
        }
    }
    v52 = (v54) => {
        var v51 = 0;
        v51 += v54;
        var v57 = (v51 < 5);
        if (v57) {
            var v59 = v52(v54);
        }
        return v51;
    };
    var v62 = v52((-0));
    var v34 = (v33 <= v62);
    if (v34) {
        v35 = 1;
        var v3 = () => {
            var v1 = 1;
            var v4 = v1;
            var v25 = (v23 == (-Infinity));
            v4 += v25;
            var v2 = v23;
            return v4;
        };
    }
    return v35;
}
var v45 = fact_31(6);
var v47 = __assert(v45, v2);
var v33 = null;
var v40 = (v33 - 1);
var v41 = fact_31(v40);
var v35 = (v33 * v41);
var v52 = null;
var v54 = null;
var v59 = v52(v54);
console.log(v59);
