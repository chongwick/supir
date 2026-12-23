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
var v15 = null;
var v12 = (4 + 0);
console.log(v12, 3);
var v20 = null;
var v21 = 0;
var v36 = (v21 > 3);
var v5 = [v20, v36, 3, 4];
var v26 = 0;
var v31 = (v26 == 2);
if (v31) {
}
var v6 = null;
var v7 = null;
var v8 = null;
if (v36) {
}
var v9 = ([v6, v7, ...v8] = v21);
while ((v5 < 6)) {
    var v25 = (v21++);
    var v40 = (v21++);
}
var v10 = ([v7, v6] = v5);
while ((((v15 = 10) < true) < v15)) {
    while (v40) {
        var v39 = (v12++);
    }
    var v18 = v39;
    var v13 = 0;
    var v19 = (v13++);
}
console.log(v20, v7, v8);
console.log(v21, v26);
