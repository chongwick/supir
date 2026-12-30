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
var v9 = null;
var v29 = null;
var v5 = null;
var v37 = 0;
for (; (v5 = 1); (v37++)) {
    var v42 = (v37 % 2);
    if (v42) {
        continue;
        var v30 = 0;
        var v15 = (v30 == 2);
        if (v15) {
            break;
            while ((v30 < (v9 = [v5, 2, (v29 = 1), 3]))) {
                var v18 = (v30++);
                v29 = 1;
                v30 = v29;
                v29 += 4;
                v29 = "now a string";
                console.log(v29, v15);
            }
        }
    }
    var v35 = 0;
    v35 += v37;
}
var v4 = [10, 20, 30];
v9 = [v5, 2, v29, 3];
v30 = 0;
var v20 = (v4?.[1]);
console.log(v20);
var v23 = [v4, 40];
console.log(v23);
var v26 = [4];
console.log(v26);
console.log(v9, v30);
v35 = 0;
console.log(v35);
