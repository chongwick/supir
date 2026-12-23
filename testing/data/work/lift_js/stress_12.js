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
var v1 = 0;
var v10 = 0;
var v15 = 0;
console.log(v10, v15);
var v2 = 0;
while ((v2 < (v8 = 10))) {
    var v34 = null;
    var v35 = (v36) => {
        var v31 = 0;
        v31 += v36;
    };
    var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
    v1 = (v43 + v43);
    var v7 = v1;
    v8 = (v2++);
    var v51 = 0;
    var v52 = null;
    v52 = (v54) => {
        var v48 = null;
        var v28 = (v15++);
        v51 += v28;
        var v57 = (v51 < Number.MAX_VALUE);
        if (v57) {
            var v59 = v52(v54);
        }
        return v51;
        __L11: while (v52) {
            var v14 = (v10++);
            v15 = 0;
            v35 = (v36) => {
                var v31 = 0;
                v31 += v36;
            };
            while ((v48 = 0)) {
                var v62 = v52(5);
                var v20 = (v62 == null);
                if (v20) {
                    continue __L11;
                }
                else {
                }
            }
            var v29 = (v10++);
            var v36 = null;
            var v38 = (v36 == 2);
            if (v38) {
                var v25 = (v10 > 3);
                if (v25) {
                    break;
                }
                continue;
            }
        }
    };
    var v62 = v52(5);
    console.log(v62);
    console.log(v2);
}
console.log(v1, 0);
