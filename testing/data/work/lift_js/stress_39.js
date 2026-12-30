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
var v4 = [3, [], (-2147483648)];
var v14 = __push((v4 ??= []), 4);
var v9 = ({[Number.EPSILON]: true, "b": v14});
var v1 = 3;
var v12 = ((v1 ??= [])[0] = 9);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])[null] ??= {})["d"] = v9);
var v28 = (2)[1];
console.log(v28);
var v29 = null;
var v26 = (delete v9?.["b"]);
var v24 = [v29, v26];
var v30 = (v4 = undefined);
var v31 = "world";
console.log(v24);
