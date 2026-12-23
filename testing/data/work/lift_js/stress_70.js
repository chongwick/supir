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
var v65 = null;
var v1 = 0;
v65 = (v66) => {
    var v8 = null;
    var v32 = 0;
    var v35 = (v32 < Number.MAX_VALUE);
    var v11 = (4 == v35);
    var v61 = (v11 + v66);
    __L2: while ((v1 < 6)) {
        var v5 = (v1++);
        var v6 = 0;
        var v16 = (v1 > 3);
        if (v16) {
            break;
        }
        __L41: while (v61) {
            var v68 = (v66 + 2);
            if (v68) {
                if (v11) {
                    continue __L2;
                }
                continue;
            }
            if (v32) {
                break __L2;
            }
            var v40 = 0;
            var v44 = (v40++);
            var v45 = 0;
            while ((v45 < 4)) {
                var v50 = (v45 == 2);
                if (v50) {
                    continue __L41;
                }
                var v58 = (v45++);
            }
            var v59 = (v40++);
        }
        var v31 = 0;
        v40 = 0;
        console.log(v40, v45);
        var v37 = v31;
        console.log(4, v37);
        while ((v6 < (v8 = 4))) {
            var v19 = (v6++);
            while (v35) {
                var v64 = [1, 2, 3, 4];
                var v73 = (typeof v64?.each === "function" ? v64.each(v65) : null);
                v31 += v73;
                var v38 = (v32++);
            }
        }
        var v20 = (v1++);
    }
};
var v6 = 0;
console.log(v1, v6);
