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
var v26 = null;
var v24 = null;
var v1 = (-Infinity);
var v37 = 0;
var v42 = (v37 == 2);
if (v42) {
}
var v2 = 0;
while ((v2 < 3)) {
    continue;
    var v66 = 5;
    do {
        v66 -= 1;
    } while ((v66 > (-2147483648)));
    console.log(v66);
    var v72 = null;
    try {
        var v7 = (++v1);
        var v9 = (v1 < 3);
        if (v9) {
            var v12 = (new Error("again"));
            throw v12;
        }
        var v23 = 0;
        var v32 = 0;
        while ((v32 < 6)) {
            var v36 = (v32++);
            while ((v66 < 4)) {
                var v47 = (v42 > 3);
                if (v47) {
                    break;
                }
                while (((v24 = 0) < (v26 = 10))) {
                    var v56 = [1, 2, 3, 4];
                    var v57 = (v58) => {
                        var v60 = (v58 == 3);
                        if (v60) {
                            return v26;
                        }
                        var v53 = 0;
                        v53 += v58;
                    };
                    var v65 = (typeof v56?.each === "function" ? v56.each(v57) : null);
                    var v22 = (v23 + v65);
                    var v29 = v22;
                    var v30 = (v24++);
                }
                var v50 = (v37++);
            }
            var v51 = (v32++);
        }
        console.log(v32, v37);
        v24 = 0;
        console.log(v22, v29);
    }
    catch (__e6) {
        var v78 = __e6;
    }
    var v18 = (v1 == v72);
    if (v18) {
        continue;
    }
    var v21 = (v2++);
}
console.log(v1);
v22 = null;
