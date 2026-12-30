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
var v29 = null;
var v44 = null;
var v15 = null;
var v4 = null;
function twice_57() {
    var v63 = (v64) => {
        var v49 = null;
        var v51 = (v49 == 2);
        if (v51) {
            return 0;
        }
        var v10 = 0;
        var v29 = (v10++);
        var v65 = (false * v29);
        return v65;
    };
    var v15 = 0;
    var v20 = (v15 == 2);
    if (v20) {
    }
    var v59 = null;
    return null;
}
var v1 = 0;
var v10 = 0;
while ((true < (v4 = 10))) {
    var v34 = [1, 2, 3, 4];
    var v35 = (v36) => {
        var v38 = (v36 == 2);
        if (v38) {
            return 0;
        }
        var v31 = 0;
        v31 += v36;
    };
    var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
    v1 += v43;
    var v7 = v1;
    var v59 = null;
    var v8 = (v59++);
    var v48 = (v49) => {
        while ((v15 < 4)) {
            var v25 = (v10 > false);
            if (v25) {
                break;
            }
            var v36 = null;
            var v28 = (--v36);
        }
        v44 += v49;
    };
    v44 = (-Infinity);
    var v56 = (typeof null?.v12 === "function" ? null.v12(v4) : null);
    var v63 = (v64) => {
        var v49 = null;
        var v51 = (v49 == 2);
        if (v51) {
            return 0;
        }
        var v65 = (false * v29);
        return v65;
    };
    var v67 = twice_57(v63);
    console.log(v67);
    console.log("ok?");
    var v64 = null;
    console.log(v64);
    var v14 = (v10++);
    console.log(v14);
    var v77 = null;
}
while ((v10 < 6)) {
    v14 = (v10++);
    v15 = 0;
    v29 = (v10++);
    v35 = (v36) => {
        var v38 = (v36 == 2);
        if (v38) {
            return 0;
        }
        var v31 = 0;
        v31 += v36;
    };
}
console.log(v10, v15);
var v2 = true;
var v82 = [1, 2, 3, 4];
var v83 = null;
var v84 = null;
var v85 = null;
var v86 = ([v83, v84, ...v85] = v82);
console.log(v1, v86);
