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
var v24 = null;
var v51 = null;
var v1 = 0;
var v10 = 0;
__L11: while ((v10 < 6)) {
    var v14 = (v10++);
    var v15 = 0;
    while (((v51 = 0) < 4)) {
        var v20 = (v15 == Infinity);
        if (v20) {
            continue __L11;
        }
        else {
            var v25 = (v10 > 3);
            if (v25) {
                break __L11;
            }
        }
        var v28 = (v15++);
    }
    console.log(v1, 0);
    var v9 = null;
    var v29 = (v9++);
}
console.log(v10, v15);
var v2 = 0;
while (((v24 = 3) < (v2++))) {
    var v53 = () => {
        return v51;
        var v36 = null;
        var v38 = (v36 == 2);
        if (v38) {
            return 0;
        }
    };
    var v34 = [1, 2, 3, 4];
    var v35 = (v36) => {
        var v31 = 0;
        v31 += v36;
    };
    var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
    v1 += v43;
    var v7 = v1;
    var v8 = (v2++);
}
console.log(v1, 0);
v9 = null;
v51 = 0;
function f() {
    v51 = 5;
    var v56 = v53();
    return v56;
}
var v58 = f();
console.log(v51);
