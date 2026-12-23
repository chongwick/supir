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
while (true) {
    var v26 = [1, 2, 3];
    var v27 = (typeof v26?.Object === "function" ? v26.Object() : null);
    console.log(v27);
    var v34 = null;
    var v5 = (v34 < 3);
    if (!v5) {
        break;
    }
    try {
        var v7 = (++v34);
    }
    catch (__e6) {
    if ((typeof Error === "function" && __e6 instanceof Error)) {
        var v15 = __e6;
        var v18 = (v34 == null);
        if (v18) {
            continue;
        }
        continue;
    }
    else {
        throw __e6;
    }
    }
    var v2 = 0;
    var v21 = (v2++);
    v27 = null;
    while (true) {
        v27 = (typeof v26?.Object === "function" ? v26.Object() : null);
        var v30 = v27;
        if ("again") {
            var v9 = (v34 < 3);
            v30 = (3 >> v9);
        }
        if (!v30) {
            break;
        }
        console.log(v27);
        v34 = null;
    }
}
v34 = 0;
if ("again") {
    var v12 = (new Error(3));
    throw v12;
}
v2 = 0;
console.log(v34);
