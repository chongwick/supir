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
var v8 = null;
var v1 = null;
var v3 = () => {
    return v1;
};
v1 = 0;
function f() {
    var v34 = null;
    var v26 = null;
    v1 = 5;
    var v6 = v3();
    return v6;
    var v11 = 0;
    for (; (v11 < 6); v11 += 2) {
        console.log(v11);
    }
    __L27: while (((v26 = 0) < null)) {
        var v30 = (v26++);
        var v31 = "";
        while ((v34 = (v31 ^ 4))) {
            var v36 = (v31 == 2);
            if (v36) {
                continue __L27;
                var v52 = null;
                var v54 = (v52 == Number.EPSILON);
                if (v54) {
                    continue;
                }
            }
            else {
                if (v8) {
                    break __L27;
                }
            }
            var v44 = (v31++);
        }
        var v45 = (v26++);
    }
}
v8 = f();
console.log(v1);
