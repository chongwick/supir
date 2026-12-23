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
function fact_35(v37 = 5) {
    var v40 = 2147483647;
    var v39 = (v37 <= 1);
    if (v39) {
        v40 = 1;
    }
    return v40;
}
var v1 = 0;
var v5 = (v6) => {
    var v90 = null;
    var v8 = (v6 == 2);
    if (v8) {
        return 0;
    }
    v1 += null;
    var v50 = fact_35(6);
    var v60 = (0 < 10);
    var v52 = __assert(v50, v60);
    var v54 = (typeof strlen === "function" ? strlen : __missing)("builtin");
    console.log(v54);
    var v80 = (0 > 3);
    if (v80) {
    }
    if (5) {
    }
    v90 = (v91) => {
        while (v60) {
            var v89 = [1, 2, 3, 4];
            var v98 = (typeof v89?.each === "function" ? v89.each(v90) : null);
            var v56 = 0;
            v56 += v98;
            var v62 = v56;
            var v57 = 0;
            var v63 = (v57++);
        }
        var v93 = (v91 == 2);
        if (v93) {
            return 0;
        }
        var v86 = 0;
        v86 += v91;
    };
};
var v4 = [1, 2, 3, 4];
var v13 = (typeof v4?.each === "function" ? v4.each(v5) : null);
function twice_14() {
    var v16 = null;
    return null;
}
var v20 = (v21) => {
    var v22 = (v21 * v1);
    return v22;
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v37 = null;
var v45 = (v37 - 1);
var v46 = fact_35(v45);
var v40 = (v37 * v46);
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
var v34 = null;
