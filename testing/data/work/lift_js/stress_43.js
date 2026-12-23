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
var v1 = 1;
var v2 = v1;
v1 += 4;
v1 = "now a string";
console.log(v1, v2);
var v25 = (!(-2147483648));
console.log(v25);
var v26 = null;
var v43 = [3, v26, 2];
var v48 = ({"a": 1, "b": 2});
var v9 = ({"k": "A".repeat(65536)});
var v19 = (v9?.["k"]);
var v20 = (v19 != null);
var v51 = ((v43 ??= [])[0] = v20);
var v53 = __push((v43 ??= []), 4);
var v63 = [...__values(v43), 0];
var v67 = (v63?.[1]);
console.log(v67);
var v68 = null;
var v56 = ((v48 ??= [])["a"] += v68);
var v60 = (((v48 ??= [])["c"] ??= {})[9] = []);
var v65 = (delete v48?.["b"]);
var v69 = (v43 = undefined);
