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
var v1 = 0;
var v3 = 0;
var v8 = (v3 % 2);
if (v8) {
    var v13 = Infinity;
    __L14: while ((v13 < (v15 = 6))) {
        var v17 = (--v13);
        var v18 = 0;
        while ((v18 < 4)) {
            var v23 = (v18 == 2);
            if (v23) {
                continue __L14;
                var v5 = "b";
                switch (v5) {
                    case "a":
                        console.log("a");
                    case "b":
                        console.log("b");
                        break;
                    default:
                        console.log("none");
                }
            }
            else {
                var v28 = (v13 - 3);
                if (v28) {
                    break __L14;
                }
            }
            var v31 = (v18++);
        }
        var v32 = (v13++);
    }
    console.log(v1);
    var v12 = null;
    console.log(v12, "none");
}
for (; v5; (v3++)) {
    v1 += v3;
}
console.log(v1);
v12 = null;
