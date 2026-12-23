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
var v8 = null;
var v1 = 0;
function f() {
    var v3 = null;
    v3 = () => {
        var v14 = null;
        var v6 = null;
        var v27 = null;
        return "again";
        var v21 = (new Error("again"));
        var v18 = (v21 < null);
        if (v18) {
            throw v21;
            if (v8) {
                return;
                while ((v27 = ((v27 = "A".repeat(65536)) == (v14 = (0 < (v6 = v3())))))) {
                    try {
                        var v16 = (++v27);
                    }
                    catch (__e15) {
                    if ((typeof Error === "function" && __e15 instanceof Error)) {
                        var v24 = __e15;
                        continue;
                    }
                    else {
                        throw __e15;
                    }
                    }
                    var v30 = (v14++);
                }
            }
        }
    };
    v1 = 5;
    var v6 = v3();
    return v6;
}
v8 = f();
console.log(v1);
