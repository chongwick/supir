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
var v4 = [10, 20, []];
var v29 = 1;
var v30 = v29;
var v9 = [1, 2, v30, 3];
var v10 = 0;
console.log(v29);
while (true) {
    console.log(v29, v30);
    var v34 = null;
    var v13 = (v34 < 5);
    if (!v13) {
        break;
    }
    var v15 = (v10 == 2);
    if (v15) {
        break;
        v29 = 1;
        v29 += 4;
        v29 = "now a string";
    }
    v9 = (v10++);
}
console.log(1);
console.log(v29);
console.log(v9, v10);
