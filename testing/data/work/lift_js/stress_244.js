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
function __method(value, name) {
    var method = value === null || value === undefined ? undefined : value[name];
    return typeof method === "function" ? method.bind(value) : function () { return null; };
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
var v43 = null;
var v48 = null;
var v56 = null;
var v58 = (v56 == "A".repeat(65536));
if (v58) {
}
var v1 = 0;
var v10 = 0;
__L11: while ((v10 < 6)) {
    var v14 = (v10++);
    var v15 = 0;
    while ((v15 < 4)) {
        var v25 = (v10 > 3);
        if (v25) {
            break __L11;
            var v47 = [1, 2];
            var v51 = ({"a": v47, "b": 2});
            for (var __entry52 of __entries(v51)) {
                var v53 = __entry52[0];
                var v54 = __entry52[1];
                for (var __entry55 of __entries(v54)) {
                    v56 = __entry55[1];
                    try {
                    var v36 = null;
                    var v38 = (v36 == 2147483647);
                    if (v38) {
                        continue;
                    }
                    var v34 = [1, 2, 3, 4];
                    v56 = (v34 + 0);
                    } finally {
                        __write_back(v54, __entry55[0], v56);
                    }
                }
                v38 = (v36 == 2147483647);
                console.log(v38, v56);
            }
        }
        var v28 = (++v15);
    }
    var v20 = (v15 == 2);
    if (v20) {
        continue;
    }
    var v29 = (++v10);
}
console.log(v10, v15);
var v2 = 0;
while (((v43 = __method((v48 = "b"), "each")(v2)) < 10)) {
    v1 += v43;
    var v7 = v1;
    var v8 = (v2++);
}
console.log(v1, v7);
