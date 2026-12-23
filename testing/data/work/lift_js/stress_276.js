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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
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
var v4 = [3, 1, ""];
var v7 = "b";
var v9 = ({"a": 1, [v7]: 2});
var v12 = ((v4 ??= [])["c"] = 9);
var v14 = __push((v4 ??= []), v4);
var v17 = ((v9 ??= [])["a"] += []);
var v21 = (((v9 ??= [])[2] ??= {})["d"] = "");
var v47 = null;
for (var __entry48 of __entries(v47)) {
    var v49 = __entry48[1];
    try {
    v49 >>= 1;
    var v46 = null;
    var v51 = (v49 == v46);
    if (v51) {
        continue;
        var v32 = 1;
        var v40 = [v32, 2];
        var v44 = ({"": v40, "b": v49});
        for (var __entry45 of __entries(v44)) {
            v46 = __entry45[0];
            v47 = __entry45[1];
            console.log(v46, v12);
            var v56 = null;
        }
    }
    } finally {
        __write_back(v47, __entry48[0], v49);
    }
}
var v31 = 1;
var v24 = [v31, 0];
var v26 = (delete v9?.[4]);
console.log(4);
var v30 = (v4 = undefined);
v31 = 1;
v32 = 1;
v31 = (v56 + 1);
v31 = "now a string";
console.log(v31, v32);
v40 = [v32, 2];
v44 = ({"": v40, "b": v49});
