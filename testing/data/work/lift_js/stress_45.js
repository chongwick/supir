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
function* _5b__5d__3d__10(v12 = 5) {
    var v14 = null;
    var v24 = _5b__5d__3d__10(v12);
    v14 = (v12 * v24);
    return v14;
}
var v1 = 0;
var v33 = null;
var v30 = 0;
v30 += v33;
console.log("done");
var v55 = null;
var v48 = (typeof v55?.getMessage === "function" ? v55.getMessage() : null);
var v28 = (typeof strlen === "function" ? strlen : __missing)(v48);
var v36 = (v30 < v28);
if (v36) {
    var v31 = null;
    var v20 = _5b__5d__3d__10(v31);
    var v38 = v31(v20);
}
var v2 = 0;
var v41 = v33(2);
var v13 = (v31 <= v41);
var v47 = null;
console.log(v13, v47);
try {
    var v44 = (new Error("boom"));
    throw v44;
    v31 = (v33) => {
        v30 += v33;
        return v30;
    };
    while (true) {
        console.log(v28);
        var v29 = null;
        if (!v29) {
            break;
        }
        v1 = (String(v1) + String(v2));
        var v7 = v1;
        var v8 = (v2++);
    }
    console.log(v48);
}
catch (__e42) {
if ((typeof TypeError === "function" && __e42 instanceof TypeError) || (typeof RangeError === "function" && __e42 instanceof RangeError)) {
    v47 = __e42;
    throw v47;
    if (v13) {
        var v14 = 1;
    }
}
else {
    throw __e42;
}
}
