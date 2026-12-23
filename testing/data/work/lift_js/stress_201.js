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
var v4 = [1, "A".repeat(65536), 3];
try {
    var v14 = 0;
    var v21 = (v14 | 3);
    switch (v21) {
        default:
            var v13 = [];
            var v27 = __push((v13 ??= []), v14);
            break;
            var v33 = 0;
            var v34 = null;
            v34 = (v36) => {
                v33 |= v36;
                return v33;
            };
            var v44 = v34(v33);
            console.log(v44);
            console.log(v33);
    }
}
catch (__e19) {
    var v48 = __e19;
}
var v5 = null;
while (true) {
    v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v8 = v5;
    if (v8) {
        v8 = (v5 < 3);
        v13 = [];
        v14 = 0;
        while ((v14 < 9)) {
            var v18 = (++v14);
            var v31 = (v14++);
        }
        console.log(v13);
    }
    if (!v8) {
        break;
    }
    if (v8) {
        var v36 = null;
        var v41 = v34(v36);
    }
    console.log(v5);
}
