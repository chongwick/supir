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
            var v9 = (v2[v2.length] = "cond");
        }
        var v11 = (v1 < 3);
        if (!v11) {
            break;
        }
    }
    var v12 = (v2[v2.length] = v1);
    var v14 = (v1 == 1);
    if (v14) {
        continue;
    }
    var v18 = (v2[v2.length] = "end");
}
var v19 = JSON;
var v20 = v19.stringify(v2);
console.log(v20);
