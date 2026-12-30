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
var v4 = ["A".repeat(65536), 40, 30];
var v10 = 0;
var v15 = (v10 == "");
if (v15) {
    var v38 = 0;
    var v43 = (v38 == 2);
    if (v43) {
    }
}
var v9 = [1, 2, 2, 3];
var v32 = [10, 20, 30];
console.log(v32);
while ((v10 < 5)) {
    var v18 = (++v4);
}
var v37 = [1, 2, 2, 3];
console.log(v37, v38);
var v56 = null;
var v23 = [v56, 2];
console.log(v23);
while ((v38 < 20)) {
    var v46 = (v38++);
}
var v26 = [4];
console.log(v26);
console.log(v46, v10);
