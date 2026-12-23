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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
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
var v1 = 0;
var v5 = (v6) => {
    var v8 = (v6 <= 2);
    if (v8) {
        return 0;
    }
    var v49 = (null == 2);
    if (v49) {
        return;
    }
    v1 += v6;
};
var v55 = 3;
var v13 = (typeof v55?.each === "function" ? v55.each(v5) : null);
function twice_14() {
    var v16 = null;
    return null;
    var v38 = [1, "A".repeat(65536)];
    var v41 = [3];
    var v42 = ({"a": v38, "b": v41});
}
var v20 = (v21) => {
    var v38 = [1, "A".repeat(65536)];
    var v41 = [3];
    var v42 = ({"a": v38, "b": v41});
    for (var __entry43 of __entries(v42)) {
        var v44 = __entry43[0];
        var v45 = __entry43[1];
        for (var __entry46 of __entries(v45)) {
            var v47 = __entry46[1];
            try {
            v47 += "A".repeat(65536);
            } finally {
                __write_back(v45, __entry46[0], v47);
            }
        }
        __write(v44, v47);
        v55 = 1;
        var v57 = (v55 > Number.EPSILON);
        if (v57) {
            v55 = 2;
            var v60 = (-2147483648);
        }
        else if ((v55 < (-5))) {
            v55 = 3;
        }
        else {
            v55 = 4;
        }
        console.log(v55, v60);
    }
    var v22 = (v21 * v1);
    return v22;
};
var v24 = twice_14(v20);
console.log(v24);
console.log(4);
var v28 = /^a.*z$/ms;
console.log(v28);
__write(null);
var v34 = null;
