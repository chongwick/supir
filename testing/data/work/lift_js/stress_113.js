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
var v4 = [1, 2, 3];
var v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
throw v5;
v5 = null;
while (true) {
    v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v8 = v5;
    if (v8) {
        continue;
        v8 = (v5 < 3);
        var v13 = 0;
        var v14 = 0;
        while ((v14 < Number.MAX_VALUE)) {
            try {
                var v19 = (++v13);
                var v21 = (v13 < 3);
                if (v21) {
                    var v24 = (new Error("again"));
                    throw v24;
                    try {
                        throw 3;
                    }
                    catch (__e35) {
                        var v52 = __e35;
                    }
                }
            }
            catch (__e18) {
                var v50 = __e18;
            }
            var v30 = (v13 == 4);
            if (v30) {
                continue;
            }
            var v23 = "again";
            var v33 = (v23++);
        }
        console.log(v13);
    }
    if (!v8) {
        break;
    }
    console.log(v5);
}
