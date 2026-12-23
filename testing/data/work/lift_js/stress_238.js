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
var v19 = null;
var v1 = "b";
var v17 = (-2147483648);
for (; (v19 = (v17 < 20)); (v17++)) {
    var v22 = (v17 >> 2);
    if (v22) {
        continue;
    }
    var v15 = 0;
    v15 += 2147483647;
}
switch (v15) {
    case v19:
        console.log("none");
        var v14 = null;
        console.log(2147483647);
        if (2147483647) {
            var v28 = "";
            var v30 = null;
            var v35 = v28(v30);
            console.log(v15);
            v15 = 0;
            console.log(v14);
        }
        break;
}
