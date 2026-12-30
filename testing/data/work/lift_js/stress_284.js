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
var v43 = null;
var v1 = [];
var v2 = 0;
while ((v43 = true)) {
    var v24 = [3, 1, 2];
    var v44 = [...__values(v24), v43];
    var v48 = (v44?.[1]);
    console.log(v48);
    var v49 = null;
    var v6 = (++v49);
    try {
        var v15 = __push((v1 ??= []), v2);
        break;
        var v9 = (Infinity ?? v2);
        switch (v9) {
        }
    }
    catch (__e7) {
        var v52 = __e7;
    }
    var v19 = (v2++);
    continue;
}
console.log(v1);
