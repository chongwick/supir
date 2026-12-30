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
var v31 = NaN;
var v4 = [3, 1, v31];
var v7 = [];
v7 = ({"a": 1, [v7]: 2});
var v12 = ((v4 ??= [])[0] = "a");
var v14 = __push((v4 ??= []), 0);
var v5 = "a";
var v36 = true;
var v17 = ((v5 ??= [])[v36] += 5);
var v24 = [...__values(v31), 1];
var v28 = (v24?.[1]);
var v21 = (((v28 ??= [])[(-0)] ??= {})["d"] = "A".repeat(65536));
var v26 = (delete v7?.["A".repeat(65536)]);
console.log(v28);
var v30 = (v4 = undefined);
v31 = 1;
console.log(v31, v7);
var v33 = (v17 > 0);
if (v33) {
    v31 = 2;
    v31 = NaN;
}
else {
    v31 = 4;
}
