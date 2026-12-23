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
var v37 = null;
var v2 = null;
var v1 = 0;
var v10 = 0;
var v45 = 0;
for (; (v45 < 6); v45 += 2) {
    var v56 = null;
    if (v56) {
        break;
    }
    if (v45) {
        continue;
    }
    while (((v2 = 0) < 10)) {
        var v34 = [];
        var v35 = (v36) => {
            var v31 = 0;
            v31 += v36;
        };
        var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
        v1 += v43;
        var v7 = v1;
        var v8 = (v2++);
    }
    console.log(v45);
}
var v15 = 0;
console.log(v10, v15);
while ((v37 = 2)) {
    var v14 = (v10++);
    while ((v15 < v7)) {
        v35 = (v36) => {
            var v31 = 0;
            v31 += v36;
        };
        var v28 = (v15++);
    }
    var v20 = (v15 == 2);
    if (v20) {
        continue;
    }
    var v29 = (v10++);
}
v2 = 0;
console.log(v1, v7);
