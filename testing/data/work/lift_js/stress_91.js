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
var v13 = null;
var v5 = null;
var v18 = null;
var v17 = null;
var v15 = null;
var v44 = null;
var v1 = 0;
while ((v44 = "now a string")) {
    var v10 = 0;
    var v25 = (v10 > 3);
    if (v25) {
        while ((v5 = ((v18 = ((v15 = 0) < (v17 = 4))) < 10))) {
            console.log(v10, v5);
            var v30 = null;
            v1 += v30;
            while ((v13 = (4 < 6))) {
                var v14 = (v10++);
                v18 = (v10++);
            }
            var v7 = v13;
            var v2 = 0;
            var v8 = (v2++);
        }
        break;
    }
    if (v18) {
        var v35 = (v36) => {
            if (1) {
                return v44;
            }
            var v31 = null;
            v31 += v36;
        };
        continue;
    }
    else {
        v44 = 1;
        var v45 = v44;
        v44 = (4 + 4);
        v44 = "now a string";
        console.log(v44, v45);
    }
    var v28 = (v15++);
}
v10 = 0;
v5 = (v18 < 10);
console.log(v10, v5);
v30 = null;
v2 = 0;
console.log(v1, v7);
