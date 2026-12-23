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
var v1 = Number.EPSILON;
var v13 = (3 % 3);
var v21 = null;
var v3 = `hello ${v13} x${v21}`;
console.log(v3);
var v5 = [];
var v6 = 0;
while (true) {
    console.log(v5);
    var v24 = null;
    if (!v24) {
        break;
    }
    try {
    }
    catch (__e11) {
        var v26 = __e11;
    }
    var v10 = (++v6);
    continue;
    var v19 = __push((v5 ??= []), v24);
    break;
    switch (v13) {
    }
    var v23 = (v6++);
}
console.log(v5);
v24 = null;
