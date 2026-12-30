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
var v28 = null;
var v1 = 1;
if (v1) {
    v1 = 2;
    var v6 = "only here";
}
else if ((v1 < (-5))) {
    while (((v28 = 0) < 4)) {
        var v33 = (v28 == 2);
        if (v33) {
            continue;
            var v48 = (v49) => {
                var v51 = (v49 == v49);
                if (v51) {
                    return 0;
                }
                var v44 = (v1 + v49);
            };
            while (2) {
                var v23 = 0;
                var v27 = (v23++);
                var v42 = (v1++);
            }
        }
        var v41 = (v28++);
        var v38 = (v41 > 3);
        if (v38) {
            break;
        }
    }
    v1 = Infinity;
}
else {
    v1 = 4;
}
console.log(v1, v6);
