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
var v1 = 0;
var v2 = [];
for (var __again3 = false; ; __again3 = true) {
    if (__again3) {
        v1 += 1;
        if (true) {
            var v15 = (v2[v2.length] = "step");
        }
    }
    if (true) {
        var v7 = (v2[v2.length] = "cond");
    }
    var v9 = (v1 < 3);
    if (!v9) {
        break;
    }
    var v16 = (v2[v2.length] = v1);
    var v18 = (v1 == 1);
    if (v18) {
        continue;
    }
    var v22 = (v2[v2.length] = "end");
}
var v23 = JSON;
var v24 = v23.stringify(v2);
console.log(v24);
