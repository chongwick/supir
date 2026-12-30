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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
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
var v4 = [3, 1, 2];
var v30 = (v4 = undefined);
var v26 = (delete v30?.["b"]);
var v12 = ((v26 ??= [])[0] = 9);
var v9 = ({"a": 2, [v12]: 2});
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] -= v12);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values("a"), 0];
var v28 = (v24?.[1]);
console.log(v28);
try {
    var v33 = (new Error("boom"));
    throw v33;
}
catch (__e31) {
if ((typeof TypeError === "function" && __e31 instanceof TypeError) || (typeof RangeError === "function" && __e31 instanceof RangeError)) {
    var v36 = __e31;
    var v37 = (typeof "c"?.getMessage === "function" ? "c".getMessage() : null);
    console.log(v37);
    throw v36;
}
else {
    throw __e31;
}
}
finally {
    console.log("done");
}
