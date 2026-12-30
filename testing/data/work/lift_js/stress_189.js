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
var v35 = null;
function twice_14() {
    var v20 = (v21) => {
        var v1 = 0;
        var v22 = (2 * v1);
        return v22;
    };
    var v41 = null;
    return null;
}
var v1 = 0;
var v6 = null;
var v8 = (v6 == 2);
if (v8) {
}
var v4 = [1, 2, 3, 4];
var v28 = /^a.*z$/ms;
var v13 = (typeof v4?.each === "function" ? v4.each(v28) : null);
var v20 = (v21) => {
    var v22 = (2 * v1);
    return v22;
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
console.log(0);
__L36: while (((v35 = 0) < 6)) {
    var v39 = (v13--);
    var v40 = 0;
    while (v1) {
        var v45 = (v40 == 2);
        if (v45) {
            continue __L36;
        }
        else {
            var v5 = (v6) => {
                var v50 = (v20 > 3);
                if (v50) {
                }
                v1 = (v20 - v6);
            };
        }
        var v53 = (v40++);
    }
    var v54 = (v35++);
}
console.log(null);
var v34 = null;
