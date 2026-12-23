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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v1 = 4;
var v17 = [3, 1, 2];
var v22 = ({"a": 1, "b": "a"});
var v46 = () => {
    var v47 = v22;
    v47 += 5;
    var v45 = 5;
    return v47;
};
var v52 = (typeof v46 === "function" ? v46 : __missing)();
var v45 = 2;
console.log(v52, 1, v45);
var v53 = null;
var v25 = ((v17 ??= [])[v53] = 9);
var v27 = __push((v17 ??= []), Number.MAX_VALUE);
var v3 = (v1 > 0);
if (v3) {
    v1 = 2;
    var v6 = (-Infinity);
}
var v30 = ((v22 ??= [])["a"] += 5);
var v34 = (((v22 ??= [])["c"] ??= {})["d"] = 7);
var v37 = [v46, 0];
var v39 = (delete v22?.["b"]);
var v41 = (v27?.[1]);
console.log(v41);
var v43 = (v17 = undefined);
v1 = 3;
v1 = [];
console.log(v1, v6);
