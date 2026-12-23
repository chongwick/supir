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
var v13 = null;
function* _2b__11(v13 = 5) {
    var v32 = null;
    var v44 = null;
    var v43 = null;
    var v15 = null;
    v32 = (v34) => {
        var v45 = () => {
            var v46 = v43;
            v46 += 5;
            v44 = v46;
            return v46;
        };
        var v31 = "";
        v31 += v45;
        var v37 = (v31 < 5);
        if (v37) {
            var v39 = v32(v34);
        }
        return v31;
    };
    var v42 = v32(2);
    var v14 = (v13 <= v42);
    if (v14) {
        v15 = 1;
    }
    return v15;
    v43 = 1;
    v44 = 2;
    var v45 = () => {
        var v46 = v43;
        v46 += 5;
        v44 = v46;
        return v46;
    };
    var v51 = (typeof v45 === "function" ? v45 : __missing)();
    console.log(v51, v43, v44);
}
var v43 = 1;
var v20 = (v43 - 1);
var v21 = _2b__11(v20);
var v15 = (v13 * v21);
var v45 = () => {
    var v46 = v43;
    v46 += 5;
    var v44 = v46;
    return v46;
};
var v1 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    var v25 = _2b__11(6);
    v4 = (v25 + v20);
    v2 = v4;
    return v4;
    var v27 = __assert(v25, 720);
    var v29 = (typeof strlen === "function" ? strlen : __missing)("builtin");
    console.log(v29);
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v2);
