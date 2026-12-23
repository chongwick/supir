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
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.[null]);
var v10 = v9;
console.log(v10);
var v43 = null;
console.log(v43);
var v56 = (v3 != null);
var v57 = (v4 != null);
var v58 = (v56 && v57);
var v16 = "a";
var v59 = (v16 != null);
var v17 = (v58 && v59);
console.log(v17);
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
var v37 = [1, 2];
var v40 = [3];
var v41 = ({[v16]: v37, "b": v40});
__L42: for (var __entry42 of __entries(v41)) {
    v43 = __entry42[0];
    var v44 = __entry42[1];
    console.log(v43, 1);
    for (var __entry45 of __entries(v44)) {
        var v46 = __entry45[1];
        try {
        var v48 = (v46 == 2);
        if (v48) {
            continue __L42;
        }
        v46 += 1;
        } finally {
            __write_back(v44, __entry45[0], v46);
        }
    }
}
