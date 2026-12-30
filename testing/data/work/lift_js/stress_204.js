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
var v8 = 1;
var v32 = 0;
v32 &= "b";
var v34 = (v8 < v32);
var v4 = [3, v34, 2];
var v9 = ({[v8]: v8, "b": v8});
v32 = 0;
for (; v8; v32 &= "b") {
    console.log(v32);
}
var v12 = ((v4 ??= [])[Number.MAX_VALUE] = 2);
var v14 = __push((v4 ??= []), "b");
var v17 = ((v9 ??= [])[false] += 5);
var v2 = 1;
var v21 = (((v9 ??= [])["c"] ??= {})[v2] = 3);
var v24 = [6, 0];
v2 = (delete v9?.[2]);
console.log(2);
var v30 = (v4 = undefined);
