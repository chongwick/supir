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
var v14 = null;
var v8 = null;
var v7 = null;
var v22 = null;
var v1 = Number.MAX_VALUE;
var v3 = 0;
__L2: for (; (v3 < 20); (v3++)) {
    while ((((v22 = 0) > 3) < 6)) {
        var v26 = (v22++);
        var v27 = 2147483647;
        var v32 = (v27 == 2);
        if (v32) {
            continue __L2;
        }
        while ((v8 = (v3 % (v7 = 2)))) {
            while (((v14 = 0) > 10)) {
                var v49 = 2;
                var v13 = 0;
                v13 += v49;
                var v19 = v13;
                var v20 = (v14++);
            }
            v49 = (v48) => {
                var v50 = (v48 == v20);
                if (v50) {
                    return 0;
                }
                var v43 = 0;
                v43 += v7;
            };
            var v40 = (v27++);
        }
        var v41 = (v22++);
    }
    v8 = (v3 % 2);
    if (v8) {
        if (v49) {
            break;
        }
        continue;
    }
    v1 += v3;
}
console.log(v1);
