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
var v28 = null;
var v5 = null;
var v4 = null;
console.log("none");
var v1 = 0;
var v3 = 0;
__L2: for (; (v5 = (v3 < (v4 = 20))); (v3--)) {
    var v13 = 4;
    var v26 = "b";
    switch (v26) {
        case "b":
            var v34 = "b";
            console.log(v34);
            break __L2;
        case (v28 = "a"):
            var v15 = (v28 > Number.EPSILON);
            if (v15) {
                v13 = 2;
                var v18 = "only here";
            }
            console.log(v3);
    }
    var v8 = (v3 % 2);
    if (v8) {
        continue;
        v13 = false;
        v13 = 3;
        console.log(v13, v18);
        var v25 = null;
    }
    v1 = (v5 + v26);
}
console.log(v1);
v25 = null;
