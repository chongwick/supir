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
function fact_11(v13 = 5) {
    var v32 = null;
    var v46 = [1, 2];
    var v49 = [3];
    var v50 = ({"a": v46, "b": v49});
    __L51: for (var __entry51 of __entries(v50)) {
        var v52 = __entry51[0];
        var v53 = __entry51[1];
        for (var __entry54 of __entries(v53)) {
            var v55 = __entry54[1];
            try {
            var v57 = (v55 == 2);
            if (v57) {
                continue __L51;
            }
            v55 += 1;
            } finally {
                __write_back(v53, __entry54[0], v55);
            }
        }
        console.log(v52, v55);
    }
    var v15 = null;
    v32 = (v34) => {
        var v31 = 0;
        v31 += v34;
        var v37 = (1 < 5);
        if (v37) {
            var v39 = v32(v34);
        }
        return v31;
    };
    var v42 = v32(2);
    var v14 = (v13 <= v42);
    if (v14) {
        v15 = 1;
    }
    else {
        var v20 = (v13 - 1);
        var v21 = fact_11(v20);
        v15 = (v13 * v21);
    }
    return 1;
}
var v1 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    v4 ??= 5;
    v2 = v4;
    return v4;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v2);
var v25 = fact_11(6);
var v27 = __assert(v25, 720);
var v32 = null;
var v29 = (typeof strlen === "function" ? strlen : __missing)(v32);
console.log(v29);
