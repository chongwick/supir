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
function twice_36() {
    var v38 = null;
    return null;
}
while ((twice_36 < 3)) {
    try {
        var v7 = (++v1);
        if (1) {
            var v12 = (new Error("again"));
            throw v12;
        }
        var v23 = 0;
        var v27 = (v28) => {
            var v30 = (v28 == 2);
            if (v30) {
                return 0;
            }
            v23 += v28;
        };
        var v26 = [1, 2, 3, 4];
        var v35 = (typeof v26?.each === "function" ? v26.each(v27) : null);
        var v42 = (v43) => {
            var v61 = (v43++);
            var v44 = (v43 * v61);
            return v44;
        };
        var v46 = twice_36(v42);
        console.log(v46);
        console.log("ok?");
        var v50 = /^a.*z$/ms;
        console.log(v50);
        console.log(null);
        var v56 = null;
    }
    catch (__e6) {
    if ((typeof Error === "function" && __e6 instanceof Error)) {
        var v15 = __e6;
        continue;
    }
    else {
        throw __e6;
    }
    }
    var v18 = (v1 == 4);
    if (v18) {
        continue;
    }
    var v2 = 0;
    var v21 = (v2++);
}
v2 = 0;
console.log(v1);
