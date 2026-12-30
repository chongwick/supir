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
var v59 = null;
var v26 = null;
var v4 = [10, 20, 30];
var v9 = [1, 2, 2, (-2147483648)];
var v10 = 0;
var v20 = (v4?.[1]);
console.log(v20);
var v15 = (v10 == 2);
if (v15) {
    var v29 = 0;
    var v38 = 0;
    while ((v38 < 6)) {
        var v42 = (v38++);
        var v53 = (v38 > 3);
        if (v53) {
            break;
        }
        var v43 = 0;
        while (((v26 = [4]) < 4)) {
            var v56 = (v43++);
        }
        var v48 = (v43 == false);
        if (v48) {
            continue;
        }
        while ((v10 < 5)) {
            var v18 = (v10++);
        }
        var v57 = (v38++);
        var v72 = 5;
        do {
            v72 /= 1;
        } while ((v72 > 0));
        console.log(v72);
    }
    while ((v59 = 0)) {
        var v63 = (v64) => {
            var v66 = (v15 == 2);
            if (v66) {
                return 0;
            }
            v59 += v64;
        };
        v53 = (v38 > 3);
        v29 += v53;
        var v35 = v29;
        var v30 = 0;
        var v36 = (v30++);
    }
    console.log(v38, v43);
    v30 = 0;
    console.log(v29, v35);
}
var v23 = [v4, 40];
console.log(v23);
v26 = [4];
console.log(v26);
console.log(v9, v10);
