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
var v4 = ["b", 1, null];
var v9 = ({"a": null, "b": null});
var v12 = ((v4 ??= [])[0] = 9);
var v13 = 4;
var v14 = __push((v13 ??= []), v13);
var v17 = ((v9 ??= [])[null] += 5);
var v21 = (((v9 ??= [])[1] ??= {})["d"] = v12);
var v24 = [...__values(v4), 0];
var v30 = (v17 = undefined);
var v26 = (delete v9?.[v30]);
console.log(0);
var v34 = null;
var v28 = (v24?.[v34]);
console.log(v28);
var v31 = "world";
