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
var v1 = NaN;
var v3 = 0;
for (; ; (v3++)) {
    var v34 = ({"a": 1, "b": 2});
    var v13 = 1;
    var v46 = (((v34 ??= [])["c"] ??= {})[v13] = 7);
    if (!v46) {
        break;
    }
    v1 += v3;
}
console.log(v1);
var v12 = null;
var v29 = [3, 1, 2];
v34 = ({"a": 1, "b": 2});
var v37 = ((v29 ??= [])[0] = 9);
var v51 = (delete v34?.[2147483647]);
var v39 = __push((v51 ??= []), Number.MAX_VALUE);
var v23 = "a";
var v42 = ((v34 ??= [])[v23] += 5);
v46 = (((v34 ??= [])["c"] ??= {})[v13] = 7);
var v49 = [...__values(v29), 0];
if (v12) {
    v13 = 1;
    v13 = 3;
    v13 = NaN;
    var v18 = (-0);
    console.log(v13, v18);
}
console.log(v49);
var v55 = (v29 = undefined);
var v5 = (v3 * 20);
var v15 = (v13 > v5);
if (v15) {
    v13 = 2;
    v18 = (-0);
}
