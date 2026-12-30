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
var v57 = null;
var v4 = [3, 2, 3];
var v5 = null;
var v8 = v5;
if (v8) {
    var v22 = 0;
    var v37 = (v22 > 3);
    v8 = (v37 < 3);
}
var v13 = 0;
v22 = 0;
var v27 = (-Infinity);
var v32 = (v27 == 2);
if (v32) {
    while (true) {
        v5 = (typeof v8?.shift === "function" ? v8.shift() : null);
        v8 = v5;
        if (!v8) {
            break;
        }
        console.log(v5);
        var v12 = null;
    }
    v37 = (v22 > 3);
    if (v37) {
    }
}
while ((v57 = 1)) {
    var v2 = 2;
    var v26 = (v2++);
    while (true) {
        var v58 = v57;
        if (!v58) {
            break;
        }
        while ((0 < 10)) {
            var v46 = [3, 4];
            var v47 = (v48) => {
                var v50 = (v48 == v27);
                if (v50) {
                    return 0;
                }
                var v43 = (4 + v48);
            };
            var v55 = (typeof v46?.each === "function" ? v46.each(v47) : null);
            v13 += v55;
            var v19 = v13;
            var v10 = 3;
            var v20 = (v10++);
        }
        var v40 = (v27++);
    }
    var v66 = null;
    var v41 = (--v66);
}
console.log(v22, v27);
var v14 = 0;
console.log(v13, 2);
