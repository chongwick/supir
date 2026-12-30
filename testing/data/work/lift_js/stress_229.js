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
var v29 = null;
var v1 = [];
var v2 = (-0);
while ((v2 < 9)) {
    var v21 = 0;
    var v24 = (v21 < 6);
    var v6 = (++v24);
    try {
        var v26 = 0;
        var v30 = 2;
        v30 = (v26 == v30);
        switch (v30) {
            case 0:
                continue;
        }
        break;
        var v36 = (v21 > 3);
        if (v36) {
            __L22: while (v24) {
                var v25 = (v21++);
                while ((v29 = (v24 < null))) {
                    if (v30) {
                        continue __L22;
                    }
                    var v39 = (v26++);
                }
                v29 = (v30++);
            }
            break;
        }
        console.log(v21, v26);
    }
    catch (__e7) {
        var v43 = __e7;
    }
    var v15 = __push((v1 ??= []), v2);
    var v19 = (v2++);
}
console.log(v6);
