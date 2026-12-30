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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
var v24 = null;
var v51 = null;
var v5 = [1, 2, 3, 4];
var v6 = null;
var v7 = null;
var v8 = null;
var v47 = null;
var v49 = (v47 == 2);
if (v49) {
}
var v9 = ([v6, v7, ...v8] = v5);
var v10 = ([v7, v6] = v5);
console.log(v6, v7, v8);
var v12 = 0;
var v21 = 0;
var v26 = 0;
console.log(v21, v26);
var v13 = 0;
while ((v51 = 0)) {
    __L22: while ((v24 = (v21 ^ 6))) {
        var v25 = (v21++);
        while ((v26 < 4)) {
            var v31 = __cmp(v26, 2);
            if (v31) {
                var v45 = [1, 2, 3, 4];
                var v36 = (v21 > v45);
                if (v36) {
                    break __L22;
                }
                continue __L22;
            }
            var v39 = (v26++);
        }
        var v40 = (v21++);
    }
    v45 = [1, 2, 3, 4];
    var v46 = (v47) => {
        var v42 = 0;
        v42 += v47;
    };
    var v54 = (typeof v45?.each === "function" ? v45.each(v46) : null);
    v12 += v54;
    var v18 = v12;
    var v19 = (v13++);
}
console.log(v12, v18);
